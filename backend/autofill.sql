BEGIN;

CREATE OR REPLACE FUNCTION public.get_application_autofill(target_program text)
RETURNS TABLE (source_program text, answers jsonb)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $function$
  SELECT previous.program_slug,
    jsonb_strip_nulls(
      jsonb_build_object(
        'name', previous.answers ->> 'name',
        'contactType', previous.answers ->> 'contactType',
        'contact', previous.answers ->> 'contact'
      )
      || CASE
        WHEN target_program IN ('growthcamp', 'growthx')
          AND previous.program_slug IN ('growthcamp', 'growthx')
        THEN jsonb_build_object(
          'university', previous.answers ->> 'university',
          'program', previous.answers ->> 'program',
          'semester', previous.answers ->> 'semester',
          'city', previous.answers ->> 'city'
        )
        ELSE '{}'::jsonb
      END
    )
  FROM public.program_applications AS previous
  WHERE previous.user_id = (SELECT auth.uid())
    AND previous.form_version = 1
    AND target_program IN ('growthcamp', 'growthx', 'growthconnect')
    AND previous.program_slug <> target_program
  ORDER BY previous.submitted_at DESC, previous.id DESC
  LIMIT 1;
$function$;

REVOKE ALL ON FUNCTION public.get_application_autofill(text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_application_autofill(text) TO authenticated;

COMMENT ON FUNCTION public.get_application_autofill(text)
  IS 'Returns only reusable fields from the caller''s latest submission to a different program.';

NOTIFY pgrst, 'reload schema';
COMMIT;
