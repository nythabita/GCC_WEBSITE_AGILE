import { test, expect, type Page } from '@playwright/test';

const owner = '11111111-1111-4111-8111-111111111111';
const savedId = '33333333-3333-4333-8333-333333333333';
function sessionFixture() {
  const expiry = Math.floor(Date.now()/1000)+3600;
  const token = `${Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url')}.${Buffer.from(JSON.stringify({sub:owner,role:'authenticated',aud:'authenticated',exp:expiry})).toString('base64url')}.test-signature`;
  const user = {id:owner,email:'tester@example.com',aud:'authenticated',role:'authenticated',app_metadata:{provider:'google',providers:['google']},user_metadata:{full_name:'Test Student'},created_at:'2026-11-18T00:00:00Z',email_confirmed_at:'2026-11-18T00:00:00Z',is_anonymous:false};
  return { access_token: token, refresh_token: 'test-refresh-token', expires_in: 3600, expires_at: expiry, token_type: 'bearer', user };
}

async function signInFixture(page: Page) {
  await page.addInitScript((session) => {
    if (sessionStorage.getItem('fixture-seeded')) return;
    sessionStorage.setItem('fixture-seeded', 'yes');
    localStorage.setItem('sb-gcc-test-auth-token', JSON.stringify(session));
  }, sessionFixture());
}

test.beforeEach(async ({ page }) => {
  // A missing route mock must never call a hosted Supabase endpoint.
  await page.route('https://gcc-test.supabase.co/**', (route) => route.abort());
});

async function completeForm(page: Page, steps = 2) {
  await expect(page.locator('form')).toBeVisible();
  for(let i=0;i<steps;i++) {
    for(const group of await page.locator('form fieldset[data-field]').all()) {
      const boxes=group.locator('input[type=checkbox]'); if(await boxes.count() && !await group.locator('input[type=checkbox]:checked').count()) await boxes.first().check();
    }
    const names=await page.locator('form input[type=radio]').evaluateAll(elements=>[...new Set(elements.map(e=>(e as HTMLInputElement).name))]);
    for(const name of names) {const radios=page.locator(`form input[type=radio][name="${name}"]`); if(!await page.locator(`form input[type=radio][name="${name}"]:checked`).count())await radios.first().check();}
    for(const box of await page.locator('form div[data-field] input[type=checkbox]').all())await box.check();
    // Select controlling choices before filling dependent inputs (areas can replace explanation fields).
    for(const field of await page.locator('form input[type=text]:not([disabled]),form textarea').all()) {
      const mode=await field.getAttribute('inputmode'); await field.fill(mode==='email'?'tester@example.com':mode==='url'?'https://example.com/work':'Jawaban uji');
    }
    await page.locator('form button[type=submit]').click();
  }
  if (await page.locator('input[name=consent]').count()) await page.locator('input[name=consent]').check();
  if (steps === 2) await expect(page.getByRole('button',{name:'Kirim Pengajuan',exact:true})).toBeEnabled();
}

test('a logged-out visitor must sign in before accessing a program form', async ({page})=> {
  await page.goto('/apply/growthclient/form');
  await expect(page).toHaveURL(/\/login\?next=/);
  await expect(page.getByRole('heading',{name:'Masuk ke GCC'})).toBeVisible();
});
test('login offers Google only and shows no prototype or demo content', async ({page})=> {
  await page.goto('/login');
  await expect(page.getByRole('button',{name:'Lanjutkan dengan Google',exact:true})).toBeVisible();
  await expect(page.getByLabel('Email address',{exact:true})).toHaveCount(0);
  await expect(page.getByRole('button',{name:'Create Account',exact:true})).toHaveCount(0);
  await expect(page.getByText('Anda sudah masuk',{exact:true})).toHaveCount(0);
  await expect(page.getByText(/prototype|demo/i)).toHaveCount(0);
  await expect(page.getByRole('main')).toBeVisible();
});
test('Google redirect exchanges the code and returns to the protected form', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.route('**/auth/v1/authorize?*', async (route) => {
    const request = new URL(route.request().url());
    expect(request.searchParams.get('provider')).toBe('google');
    expect(request.searchParams.get('code_challenge')).toBeTruthy();
    const redirect = new URL(request.searchParams.get('redirect_to')!);
    expect(redirect.pathname).toBe('/login');
    redirect.searchParams.set('code', 'gcc-test-code');
    await route.fulfill({ status: 302, headers: { location: redirect.href } });
  });
  await page.route('**/auth/v1/token?grant_type=pkce', async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload.auth_code).toBe('gcc-test-code');
    expect(payload.code_verifier).toBeTruthy();
    await route.fulfill({ json: sessionFixture() });
  });
  await page.route('**/rest/v1/program_applications?*', (route) => route.fulfill({ json: [] }));
  await page.goto('/apply/growthclient/form');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Lanjutkan dengan Google' }).click();
  await expect(page.getByRole('heading', { name: 'Anda sudah masuk' })).toBeVisible();
  await expect(page.getByText('tester@example.com')).toBeVisible();
  await page.getByRole('button', { name: 'Lanjutkan', exact: true }).click();
  await expect(page).toHaveURL(/\/apply\/growthclient\/form$/);
  await expect(page.locator('form')).toBeVisible();
});

test('a callback code without a session explains how to retry', async ({ page }) => {
  await page.goto('/login?code=expired-test-code');
  await expect(page.getByRole('alert')).toContainText('Login Google belum berhasil');
  await expect(page.getByRole('button', { name: 'Lanjutkan dengan Google' })).toBeEnabled();
});
test('a denied Google consent shows a retryable error', async ({ page }) => {
  await page.goto('/login?error=access_denied');
  await expect(page.getByRole('alert')).toContainText('Login Google belum berhasil');
  await expect(page.getByRole('button', { name: 'Lanjutkan dengan Google' })).toBeEnabled();
});
test('Discover is the landing page and needs no homepage API', async ({ page }) => {
  let homepageRequests = 0;
  await page.route('**/rest/v1/homepage_content*', (route) => { homepageRequests++; return route.abort(); });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Think Structurally/);
  await expect(page.getByRole('link', { name: 'Jelajahi Program', exact: true }).first()).toHaveAttribute('href', '/programs');
  await expect(page.getByRole('link', { name: 'About GCC', exact: true }).first()).toHaveAttribute('href', '/about');
  await page.goto('/discover');
  await expect(page).toHaveURL(/\/$/);
  expect(homepageRequests).toBe(0);
});

test('old program URLs redirect to GrowthWork and GrowthClient', async ({ page }) => {
  await page.goto('/apply/growthx');
  await expect(page).toHaveURL(/\/apply\/growthwork$/);
  await page.goto('/apply/growthx/form');
  await expect(page).toHaveURL(/\/apply\/growthwork$/);
  await page.goto('/apply/growthconnect');
  await expect(page).toHaveURL(/\/apply\/growthclient$/);
});

test('GrowthWork listing filters and paginates ten jobs per page', async ({ page }) => {
  await page.goto('/apply/growthwork');
  const cards = page.locator('#job-list li h2');
  await expect(cards).toHaveCount(10);
  await page.getByRole('button', { name: 'Halaman 3', exact: true }).click();
  await expect(page).toHaveURL(/page=3/);
  await page.getByLabel('Industri').selectOption('F&B');
  await expect(cards).toHaveCount(3);
  await page.getByRole('searchbox', { name: 'Cari loker' }).fill('erp');
  await page.getByRole('button', { name: 'Cari loker' }).click();
  await expect(cards).toHaveCount(1);
});

test('GrowthWork application requires login and returns to the same job', async ({ page }) => {
  await page.goto('/apply/growthwork/konsultan-marine');
  await page.getByRole('link', { name: 'Lamar Sekarang' }).click();
  await expect(page).toHaveURL(/\/login\?next=%2Fapply%2Fgrowthwork%2Fkonsultan-marine%2Flamar$/);
});

test('GrowthWork application validates the CV and shows the confirmation', async ({ page }) => {
  await signInFixture(page);
  await page.goto('/apply/growthwork/konsultan-marine/lamar');
  await page.getByRole('button', { name: 'Kirim Lamaran' }).click();
  await expect(page.getByText('Unggah CV kamu dulu.')).toBeVisible();
  const cv = page.locator('#apply-cv');
  await cv.setInputFiles({ name: 'cv.docx', mimeType: 'application/msword', buffer: Buffer.from('x') });
  await expect(page.getByText('CV harus berformat PDF.')).toBeVisible();
  await cv.setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
  await page.getByLabel('Nama Lengkap').fill('Test Student');
  await page.getByLabel('Tempat, Tanggal Lahir').fill('Bandung, 17 Agustus 2003');
  await page.getByLabel('Pengalaman Kerja').fill('Magang analis.');
  await page.getByRole('button', { name: 'Kirim Lamaran' }).click();
  await expect(page.getByRole('heading', { name: 'Jawaban dikirim' })).toBeVisible();
});

// The GrowthClient form still saves under the backend slug 'growthconnect'.
for(const [slug,path] of [['growthcamp','/learn/growthcamp/form'],['growthconnect','/apply/growthclient/form']] as const) {
  test(`${slug}: failed save preserves form, successful save shows server receipt, reload shows existing submission`, async({page})=> {
    await signInFixture(page); let fail=true; let stored=false; let posts=0;
    const receipt={id:savedId,user_id:owner,program_slug:slug,form_version:2,submitted_at:'2026-11-18T00:00:00Z'};
    await page.route('**/rest/v1/program_applications*',async route=> {
      if(route.request().method()==='POST') {
        posts++; const payload=route.request().postDataJSON(); expect(Object.keys(payload).sort()).toEqual(['answers','form_version','program_slug']); expect(payload.program_slug).toBe(slug); expect(payload.form_version).toBe(2);
        if(fail){await route.fulfill({status:503,body:'unavailable'});return;}
        stored=true;await route.fulfill({status:201,contentType:'application/json',body:JSON.stringify([receipt])});
      }else await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(stored?[receipt]:[])});
    });
    await page.goto(path);
    await expect(page.getByText('Langkah 1 dari 3')).toBeVisible();
    await completeForm(page);
    await expect(page.getByText('Langkah 3 dari 3')).toBeVisible();
    await expect(page.getByText('tester@example.com', { exact: true }).first()).toBeVisible();
    await page.getByRole('button',{name:'Kirim Pengajuan',exact:true}).click();
    await expect(page.getByRole('alert')).toBeVisible(); await expect(page.getByText(savedId,{exact:true})).toHaveCount(0);
    await expect(page.getByRole('heading',{name:/Tinjau jawaban/})).toBeVisible();
    fail=false; await page.getByRole('button',{name:'Kirim Pengajuan',exact:true}).click();
    await expect(page.getByText(savedId,{exact:true})).toBeVisible(); expect(posts).toBe(2);
    await page.reload(); await expect(page.getByText(savedId,{exact:true})).toBeVisible();
    await expect(page.getByRole('button',{name:'Kirim Pengajuan',exact:true})).toHaveCount(0);
  });
}
test('autofill offers earlier GrowthCamp contact data and never overwrites touched fields', async ({ page }) => {
  await signInFixture(page);
  await page.route('**/rest/v1/program_applications*', (route) => route.fulfill({ json: [] }));
  await page.route('**/rest/v1/rpc/get_application_autofill', async (route) => {
    expect(route.request().postDataJSON()).toEqual({ target_program: 'growthconnect' });
    await route.fulfill({ json: [{ source_program: 'growthcamp', answers: { name: 'Nama Lama', contactType: 'whatsapp', contact: '081234567890' } }] });
  });
  await page.goto('/apply/growthclient/form');
  await expect(page.getByText('Pakai data dari pengajuan GrowthCamp?')).toBeVisible();
  await page.locator('input[name=name]').fill('Nama Baru');
  await page.getByRole('button', { name: 'Pakai data ini' }).click();
  await expect(page.locator('input[name=name]')).toHaveValue('Nama Baru');
  await expect(page.locator('input[name=contact]')).toHaveValue('081234567890');
  await expect(page.locator('input[name=contactType][value=whatsapp]')).toBeChecked();
  await expect(page.getByText('Pakai data dari pengajuan GrowthCamp?')).toHaveCount(0);
});

test('autofill failure leaves the form usable without an error', async ({ page }) => {
  await signInFixture(page);
  await page.route('**/rest/v1/program_applications*', (route) => route.fulfill({ json: [] }));
  await page.route('**/rest/v1/rpc/get_application_autofill', (route) => route.fulfill({ status: 503, body: 'down' }));
  await page.goto('/apply/growthclient/form');
  await expect(page.locator('form')).toBeVisible();
  await expect(page.getByText('Pakai data dari pengajuan')).toHaveCount(0);
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.locator('input[name=name]').fill('Manual');
  await expect(page.locator('input[name=name]')).toHaveValue('Manual');
});

test('signed-in user can sign out from navigation', async({page})=> {
  await signInFixture(page);
  await page.route('**/auth/v1/logout*',route=>route.fulfill({status:204}));
  await page.goto('/programs'); await page.getByRole('button',{name:/Buka menu/}).click();
  await page.getByRole('button',{name:'Logout',exact:true}).click();
  await page.goto('/apply/growthclient/form'); await expect(page).toHaveURL(/\/login\?next=/);
});

test('form pre-fills name and email from the Google account and keeps them editable', async ({ page }) => {
  await signInFixture(page);
  await page.route('**/rest/v1/program_applications*', (route) => route.fulfill({ json: [] }));
  await page.route('**/rest/v1/rpc/get_application_autofill', (route) => route.fulfill({ json: [] }));
  for (const path of ['/apply/growthclient/form', '/learn/growthcamp/form']) {
    await page.goto(path);
    await expect(page.locator('input[name=name]')).toHaveValue('Test Student');
    await expect(page.locator('input[name=contact]')).toHaveValue('tester@example.com');
    await expect(page.getByText('Kami mengisi nama dan email dari akun Google Anda.')).toBeVisible();
    await page.locator('input[name=name]').fill('Nama Lain');
    await expect(page.locator('input[name=name]')).toHaveValue('Nama Lain');
  }
});

test('Pengajuan Saya lists what the user already submitted', async ({ page }) => {
  await signInFixture(page);
  await page.route('**/rest/v1/program_applications*', (route) => route.fulfill({ json: [{
    id: savedId, user_id: owner, program_slug: 'growthconnect', form_version: 1, submitted_at: '2026-11-20T03:00:00Z',
    answers: { name: 'Budi Santoso', contactType: 'email', contact: 'budi@example.com' },
  }] }));
  await page.goto('/pengajuan');
  await expect(page.getByRole('heading', { name: 'Pengajuan Saya' })).toBeVisible();
  await page.getByText('Lihat jawaban saya').click();
  await expect(page.getByText('Budi Santoso')).toBeVisible();
  await expect(page.getByText('budi@example.com')).toBeVisible();
  await expect(page.getByText(savedId)).toBeVisible();
});

test('Pengajuan Saya requires sign-in', async ({ page }) => {
  await page.goto('/pengajuan');
  await expect(page).toHaveURL(/\/login\?next=%2Fpengajuan/);
});

test('Profil shows the account, saves a new name and lists submission status', async ({ page }) => {
  await signInFixture(page);
  let saved = '';
  await page.route('**/rest/v1/profiles*', async (route) => {
    if (route.request().method() === 'PATCH') { saved = route.request().postDataJSON().full_name; return route.fulfill({ json: [{ id: owner }] }); }
    return route.fulfill({ json: [{ id: owner, full_name: 'Test Student' }] });
  });
  await page.route('**/auth/v1/user*', (route) => route.fulfill({ json: { ...sessionFixture().user, user_metadata: { full_name: 'Nama Baru' } } }));
  await page.route('**/rest/v1/program_applications*', (route) => route.fulfill({ json: [{
    id: savedId, user_id: owner, program_slug: 'growthcamp', form_version: 1, submitted_at: '2026-11-20T03:00:00Z',
    answers: { name: 'Test Student', contactType: 'email', contact: 'tester@example.com' },
  }] }));
  await page.goto('/profil');
  await expect(page.getByRole('heading', { name: 'Profil Saya' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Badge & Sertifikasi' })).toBeVisible();
  await expect(page.getByText('Dalam Pengembangan', { exact: true })).toBeVisible();
  await expect(page.getByText('tester@example.com').first()).toBeVisible();
  await expect(page.getByText(/^Terkirim /)).toBeVisible();
  await expect(page.getByText('Belum diisi')).toBeVisible();
  await page.locator('#profil-name').fill('Nama Baru');
  await page.getByRole('button', { name: 'Simpan perubahan' }).click();
  await expect(page.getByText('Tersimpan')).toBeVisible();
  expect(saved).toBe('Nama Baru');
});

test('Profil requires sign-in', async ({ page }) => {
  await page.goto('/profil');
  await expect(page).toHaveURL(/\/login\?next=%2Fprofil/);
});

test('desktop navbar keeps Profil and Logout in a burger menu next to Pilih Program', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await signInFixture(page);
  await page.route('**/rest/v1/**', (route) => route.fulfill({ json: [] }));
  await page.goto('/about');
  const nav = page.getByRole('navigation', { name: 'Navigasi utama' });
  await expect(nav.getByRole('link', { name: 'Profil' })).toHaveCount(0);
  await expect(nav.getByRole('button', { name: 'Logout' })).toHaveCount(0);
  await nav.getByRole('button', { name: 'Menu akun' }).click();
  await expect(nav.getByRole('link', { name: 'Profil' })).toBeVisible();
  await expect(nav.getByRole('button', { name: 'Logout' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav.getByRole('link', { name: 'Profil' })).toHaveCount(0);
});
