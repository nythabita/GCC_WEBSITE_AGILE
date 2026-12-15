import type { Field, FormConfig, FormStep } from '../../../shared/form-types.ts';
import { growthcampForm } from './growthcamp-form.ts';
import { growthxForm } from './growthx-form.ts';
import { growthconnectForm } from './growthconnect-form.ts';

const studentProfile = growthcampForm.steps[0].fields
  .filter(({ id }) => ['name', 'contactType', 'contact', 'university', 'program'].includes(id))
  .map(field => ['university', 'program'].includes(field.id)
    ? { ...field, required: false, label: field.label + ' (opsional)' }
    : field);

const businessContact = growthconnectForm.steps[0].fields
  .filter(({ id }) => ['name', 'contactType', 'contact', 'city'].includes(id));

const growthxAreas = growthxForm.steps.flatMap(step => step.fields).find(field => field.id === 'areas')!;
const growthxConsent = growthxForm.steps.flatMap(step => step.fields).find(field => field.id === 'consent')!;

function shortForm(
  legacy: FormConfig,
  first: FormStep,
  second: FormStep,
  reviewFields: Field[] = [],
): FormConfig {
  return {
    ...legacy,
    steps: [first, second],
    review: {
      title: 'Tinjau jawaban',
      description: 'Periksa dan ubah jawaban jika perlu sebelum mengirim.',
      sections: [first, second].map((step, index) => ({ title: step.label, step: index, items: [] })),
      fields: reviewFields,
      finishLabel: 'Kirim Pengajuan',
    },
  };
}

const profile: FormStep = {
  id: 'profil', label: 'Profil dan kontak', title: 'Profil dan kontak',
  description: 'Isi nama dan satu kontak yang aktif.', fields: studentProfile,
};

export const formConfigsV2 = {
  growthcamp: shortForm({ ...growthcampForm, backTo: '/learn' }, profile, {
    id: 'tujuan', label: 'Tujuan dan waktu', title: 'Tujuan belajar dan waktu',
    description: 'Pilih yang ingin kamu pelajari dan waktu yang bisa kamu sediakan.',
    fields: [
      { type: 'checkboxes', id: 'goals', label: 'Apa yang paling ingin kamu pelajari?', hint: 'Pilih maksimal dua.', required: true, max: 2,
        options: ['Memahami masalah bisnis', 'Riset pelanggan', 'Analisis data', 'Menyusun rekomendasi', 'Lainnya'] },
      { type: 'radio', id: 'hours', label: 'Berapa waktu yang bisa kamu sisihkan per minggu?', required: true,
        options: ['Kurang dari 2 jam', '2–4 jam', 'Lebih dari 4 jam', 'Belum tahu'].map(value => ({ value, label: value })) },
    ],
  }),
  growthx: shortForm({ ...growthxForm, backTo: '/apply/growthwork', backLabel: 'Kembali ke GrowthWork' }, profile, {
    id: 'kontribusi', label: 'Kontribusi dan waktu', title: 'Kontribusi dan waktu',
    description: 'Ceritakan pengalaman yang paling relevan dan waktu yang bisa kamu sediakan.',
    fields: [
      { ...growthxAreas, label: 'Di bidang apa kamu paling siap berkontribusi?', hint: 'Pilih maksimal dua.' },
      { type: 'textarea', id: 'experience', label: 'Ceritakan satu pengalaman relevan dan apa yang kamu kerjakan.', placeholder: 'Boleh dari kuliah, organisasi, atau proyek pribadi.', required: true, maxWords: 120 },
      { type: 'text', id: 'availability', label: 'Kapan dan berapa jam per minggu kamu bisa ikut proyek?', placeholder: 'Contoh: Sabtu, 4 jam per minggu', required: true },
      { type: 'text', id: 'portfolio', label: 'Tautan portofolio (opsional)', placeholder: 'https://…', inputMode: 'url' },
    ],
  }, [growthxConsent]),
  growthconnect: shortForm(growthconnectForm, {
    id: 'usaha', label: 'Usaha dan kontak', title: 'Usaha dan kontak',
    description: 'Beri tahu kami siapa yang bisa dihubungi dan usaha yang diajukan.',
    fields: [
      ...businessContact,
      { type: 'text', id: 'bizName', label: 'Nama usaha', placeholder: 'Nama usaha Anda', required: true },
      { type: 'text', id: 'product', label: 'Produk atau jasa utama', placeholder: 'Produk atau jasa Anda', required: true },
    ],
  }, {
    id: 'kebutuhan', label: 'Masalah dan kebutuhan', title: 'Masalah dan kebutuhan',
    description: 'Ceritakan satu masalah yang paling ingin dibantu.',
    fields: [
      { type: 'textarea', id: 'problem', label: 'Apa satu masalah utama yang ingin dibantu?', placeholder: 'Ceritakan apa yang terjadi dan dampaknya.', required: true, maxWords: 150 },
      { type: 'textarea', id: 'change', label: 'Hasil apa yang ingin dicapai dengan bantuan GCC?', placeholder: 'Ceritakan hasil yang Anda harapkan.', required: true, maxWords: 100 },
      { type: 'textarea', id: 'tried', label: 'Apa yang sudah pernah dicoba? (opsional)', placeholder: 'Ceritakan upaya sebelumnya.', maxWords: 100 },
    ],
  }),
};
