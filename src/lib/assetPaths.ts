const BASE = "/assets";

function getFiles(pattern: string, count: number, ext: string, dir: string): string[] {
  return Array.from({ length: count }, (_, i) =>
    `${BASE}/${dir}/${pattern}${String(i + 1).padStart(2, "0")}.${ext}`
  );
}

export const assets = {
  logos: getFiles("ML Logo_", 6, "png", "logo"),
  logoJpgs: getFiles("ML Logo_", 6, "jpg", "logo"),
  models: [
    `${BASE}/models/hf_20260415_163043_ec0cbf60-20df-40f0-8a52-9460621100ac.png`,
    `${BASE}/models/hf_20260415_163047_cf1e4f03-67ad-4d7b-b7d8-d6c6687c9d91.png`,
    `${BASE}/models/hf_20260415_163051_dfc62b62-cafc-4652-b1dd-d139b7500ce9.png`,
    `${BASE}/models/hf_20260415_170712_f84b794c-b684-41ef-b73c-da0a875ec053.png`,
    `${BASE}/models/hf_20260415_170716_86617a7b-ff9c-40af-9b4c-6e1b9edbf3e0.png`,
    `${BASE}/models/hf_20260415_175037_06a083ac-9cee-4ef8-8fa5-ccceae3851d8.png`,
    `${BASE}/models/hf_20260415_175517_093c590a-1173-47d4-82c1-8e7a5a9374c5.png`,
    `${BASE}/models/hf_20260415_175634_be5f5528-48ac-41e4-8fa8-4a9c8d080445.png`,
    `${BASE}/models/hf_20260415_181619_a06b375e-eb64-4bc0-a36d-199b1df25a6e.png`,
    `${BASE}/models/hf_20260415_194814_da194f61-0cd5-489d-9962-f25b50b16418.png`,
    `${BASE}/models/hf_20260416_010444_2ed138d4-0ecd-4d09-8265-374859814f44.png`,
    `${BASE}/models/hf_20260416_010452_05c3dd2b-aca1-4bae-8f50-fb98c89232b3.png`,
    `${BASE}/models/hf_20260416_010455_c9936b83-8e48-485e-927e-5450e86c7ac3.png`,
    `${BASE}/models/hf_20260416_014641_30eee890-31c1-44c2-a58d-4768ce17d293.png`,
    `${BASE}/models/hf_20260416_014649_b4b06ec0-b2ac-468c-b663-88209031c6d5.png`,
    `${BASE}/models/hf_20260416_031437_1ed79a62-ae56-437f-8328-4295773797b5.png`,
    `${BASE}/models/hf_20260416_033747_84ccd78f-e416-4ce1-9d32-7801c8ea2ef5.png`,
    `${BASE}/models/hf_20260416_033750_6d3196bf-9d27-410b-a987-de5ec7e786d5.png`,
  ],
  events: Array.from({ length: 10 }, (_, i) => {
    const base = "hf_20260414_";
    const files = [
      `${base}215308_db8d87fb-4f4a-4196-b562-7a47abee4863.png`,
      `${base}215930_f85c3638-7380-441c-a1fa-3a2e521d38ed.png`,
      `${base}215934_2e7a6698-64d7-403f-bf8f-8fe64ff340e8.png`,
      `${base}215936_5decce2e-f8e3-4066-8ce6-f3e7f66dfab2.png`,
      `${base}215940_0d2a7d63-2d39-403a-ad57-4d3bd07a1e9a.png`,
      `${base}220731_64853ed0-8463-4d71-93ef-3ccb78265115.png`,
      `${base}220734_bc144d89-c44c-4b85-bb12-667c4f58905a.png`,
      `${base}220738_3ff7c124-74fd-4cb0-bfd7-9f49121840be.png`,
      `${base}220741_f852f3c1-d07b-4b25-9470-0b8c47620ae1.png`,
      `${base}221315_bd29823b-7520-4dcf-83e8-ca33aeb03614.png`,
    ];
    return `${BASE}/events/${files[i] || files[0]}`;
  }),
  interior: Array.from({ length: 10 }, (_, i) => {
    const base = "hf_20260415_";
    const files = [
      `${base}004205_3ce0f990-bc2d-42e6-a0cb-f53e929014cf.png`,
      `${base}004209_061e5e20-0f0d-44de-a4f9-f06a5b3a3828.png`,
      `${base}004216_e05dcc69-2f5e-48ed-a016-b7e6672ffd34.png`,
      `${base}004221_44c91699-d10b-495c-b8bb-f2010a6c4023.png`,
      `${base}004756_2ff17293-d20d-4486-926a-d614c88aca76.png`,
      `${base}004801_f079d932-6d3e-43ed-b203-d50e462be373.png`,
      `${base}004806_00aee720-61ee-4117-9010-4ac5ba394ab5.png`,
      `${base}004812_886410dd-a2ae-4706-b736-875ce6c628c7.png`,
      `${base}010440_1f04f2a3-d78f-4415-9422-51411bb73f7e.png`,
      `${base}010446_a3bdc81a-477f-45d0-b4d3-ea16c77d2925.png`,
    ];
    return `${BASE}/interior/${files[i] || files[0]}`;
  }),
  ip3d: Array.from({ length: 10 }, (_, i) => {
    const files = [
      "hf_20260410_173038_8dd5d253-83b1-4019-9163-fead98520b45.png",
      "hf_20260410_173049_044df4ae-3ca0-4bf9-9222-f92bba584425.png",
      "hf_20260410_175421_72c61b20-07a8-408b-a048-14835e2e92e0.png",
      "hf_20260410_175457_18212dce-35ab-43be-b3ec-553515ac783d.png",
      "hf_20260410_175958_34a744f2-ee80-4caf-9f9a-2d063ce2cd4b.png",
      "hf_20260410_190503_e9c0bedd-a552-484b-9e11-7fa327cd6fff.png",
      "hf_20260410_190820_fcc6d74d-e1f3-4a5e-8029-2be1c0d5e2a5.png",
      "hf_20260410_191914_74d716f6-2226-4426-aaad-c04df99ea311.png",
      "hf_20260411_070254_3a866a0c-484f-410f-a422-e9b1a17bfa63.png",
      "hf_20260411_070623_c1c86f12-fcd9-4f25-96b9-dd549a2ce14c.png",
    ];
    return `${BASE}/ip3d/${files[i] || files[0]}`;
  }),
  packaging: [`${BASE}/packaging/Packaging 2-01.jpg`, `${BASE}/packaging/Packaging 2-02.jpg`],
  tshirts: Array.from({ length: 8 }, (_, i) => {
    if (i === 6) return `${BASE}/tshirts/ML_Tshirt Design-11.png`;
    return `${BASE}/tshirts/ML_Tshirt Design-${String(i + 1).padStart(2, "0")}.jpg`;
  }),
  videos: Array.from({ length: 10 }, (_, i) => {
    const base = "hf_20260415_";
    const files = [
      `${base}182109_b16fff89-cddf-4a57-8f68-20ff87a923ee.mp4`,
      `${base}182605_fc06031c-de2d-4a31-b3aa-0fe1213b65c4.mp4`,
      `${base}183057_b4472d03-5c57-45ad-a04a-1466a1054fc2.mp4`,
      `${base}184121_6fe74be1-6a30-4b56-992a-fc37795d69d0.mp4`,
      `${base}184527_8959619d-7ebc-4ce4-86a3-f732ff984fda.mp4`,
      `${base}190440_44960bf2-3dfe-4980-ac1e-3620ef9b66af.mp4`,
      `${base}190619_732f6013-7484-4904-a43f-90549364387b.mp4`,
      `${base}190956_2e669d93-dd0e-44f0-bcf5-dd16b76a1757.mp4`,
      `${base}191729_b8d4aad9-3234-4367-840e-c65bf726c515.mp4`,
      `${base}191931_4b7ca2ce-4d70-4a70-bdb8-634afea4d80e.mp4`,
    ];
    return `${BASE}/video/${files[i] || files[0]}`;
  }),
};

export function getRandomAsset(array: string[]): string {
  return array[Math.floor(Math.random() * array.length)];
}
