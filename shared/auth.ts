const allowedReturnPaths = new Set(['/', '/about', '/programs', '/assessment', '/pengajuan', '/profil', '/discover', '/learn', '/apply', '/grow', '/learn/growthcamp', '/learn/growthcamp/form', '/apply/growthwork', '/apply/growthclient', '/apply/growthclient/form', '/apply/growthx', '/apply/growthx/form', '/apply/growthconnect', '/apply/growthconnect/form']);
// GrowthWork listings: /apply/growthwork/<id> and its application form /apply/growthwork/<id>/lamar.
const growthWorkPath = /^\/apply\/growthwork\/[a-z0-9-]{1,64}(?:\/lamar)?$/u;
export function safeReturnTo(value: unknown): string {
  return typeof value === 'string' && (allowedReturnPaths.has(value) || growthWorkPath.test(value)) ? value : '/';
}
export type AccessSession = { userId: string; accessToken: string };
