import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { fixtures } from './test-fixtures.ts';

const STUDENT = '11111111-1111-4111-8111-111111111111';
const OTHER = '22222222-2222-4222-8222-222222222222';
const NEW_ACCOUNT = '33333333-3333-4333-8333-333333333333';

test('autofill reads only the latest compatible application owned by the signed-in user', async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE service_role NOLOGIN; " +
      "CREATE SCHEMA auth; CREATE TABLE auth.users (id uuid PRIMARY KEY, raw_user_meta_data jsonb DEFAULT '{}'); " +
      "CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$; " +
      "GRANT USAGE ON SCHEMA auth TO authenticated;"
    );
    for (const file of ['forms.generated.sql', 'accounts.sql', 'autofill.sql']) {
      await db.exec(await readFile(new URL(file, import.meta.url), 'utf8'));
    }
    await db.query('INSERT INTO auth.users(id) VALUES ($1), ($2), ($3)', [STUDENT, OTHER, NEW_ACCOUNT]);

    const growthcamp = { ...fixtures.growthcamp, contactType: 'whatsapp', contact: '081234567890' };
    for (const [owner, program, answers, time] of [
      [STUDENT, 'growthcamp', growthcamp, '2026-11-01T00:00:00Z'],
      [STUDENT, 'growthx', fixtures.growthx, '2026-11-02T00:00:00Z'],
      [OTHER, 'growthconnect', fixtures.growthconnect, '2026-11-03T00:00:00Z'],
    ] as const) {
      await db.query(
        'INSERT INTO public.program_applications(user_id, program_slug, answers, submitted_at) VALUES ($1, $2, $3, $4)',
        [owner, program, answers, time]
      );
    }

    const autofill = async (target: string) => (
      await db.query('SELECT * FROM public.get_application_autofill($1)', [target])
    ).rows;
    await db.exec('SET ROLE anon');
    await assert.rejects(autofill('growthx'), /permission denied/);
    await db.exec('RESET ROLE; SET ROLE authenticated');
    const signInAs = (id: string) => db.query(
      "SELECT set_config('request.jwt.claim.sub', $1, false)", [id]
    );

    await signInAs(STUDENT);
    assert.deepEqual(await autofill('growthx'), [{
      source_program: 'growthcamp',
      answers: {
        name: growthcamp.name, contactType: 'whatsapp', contact: growthcamp.contact,
        university: growthcamp.university, program: growthcamp.program,
        semester: growthcamp.semester, city: growthcamp.city,
      },
    }]);
    assert.deepEqual(await autofill('growthconnect'), [{
      source_program: 'growthx',
      answers: { name: fixtures.growthx.name, contactType: 'email', contact: fixtures.growthx.contact },
    }]);
    assert.deepEqual(await autofill('unknown'), []);

    await signInAs(OTHER);
    assert.deepEqual(await autofill('growthcamp'), [{
      source_program: 'growthconnect',
      answers: { name: fixtures.growthconnect.name, contactType: 'email', contact: fixtures.growthconnect.contact },
    }]);
    assert.deepEqual(await autofill('growthconnect'), []);

    await signInAs(NEW_ACCOUNT);
    assert.deepEqual(await autofill('growthx'), []);
    await signInAs('');
    assert.deepEqual(await autofill('growthx'), []);
  } finally {
    await db.close();
  }
});
