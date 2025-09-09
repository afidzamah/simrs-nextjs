"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Heading,
  Button,
  Flex,
  Container,
} from "@chakra-ui/react";
import StepNavigation from "../components/StepNavigation";
import Step1 from "../components/StepPendaftaran/Step1";
import Step2 from "../components/StepPendaftaran/Step2";
// import Step3 from "../components/StepPendaftaran/Step3";
import Step4 from "../components/StepPendaftaran/Step4";
// import Step5 from "../components/StepPendaftaran/Step5";
// import Step6 from "../components/StepPendaftaran/Step6";
import Step7Review from "../components/StepPendaftaran/Step7Review";
import Link from "next/link";

export default function MultiStepForm() {
  const [step, setStep] = useState(0);

  const [formData, setFormData] = useState({
    // Step 1
    nama: "",
    nik: "",
    no_kk: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenis_kelamin: "",
    gol_darah: "",
    status_nikah: "",
    pendidikan_id: "",
    pendidikan_nama: "",
    pekerjaan_id: "",
    pekerjaan_nama: "",
    kewarganegaraan: "",

    // Step 2
    alamat_domisili: "",
    kelurahan: "",
    kecamatan: "",
    kota: "",
    provinsi: "",

    // Step 3
    nama_kontak_darurat: "",
    hubungan_kontak_darurat: "",
    no_hp_kontak_darurat: "",

    // Step 4
    nama_penanggung_jawab: "",
    hubungan_penanggung_jawab: "",
    no_hp_penanggung_jawab: "",

    // Step 5
    jenis_penjamin: "",
    nomor_kartu: "",
    nama_penanggung: "",

    // Step 6
    dokter: "",
    rujukan_dari: "",
    keluhan: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isFormElement =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT";

      if (e.key === "Enter" && !e.shiftKey && !isFormElement && step < 6) {
        e.preventDefault();
        setStep((prev) => prev + 1);
      }

      if (e.key === "Enter" && e.shiftKey && !isFormElement && step > 0) {
        e.preventDefault();
        setStep((prev) => prev - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [step]);

  const steps = [
    { label: "Identitas", isCompleted: step > 0 },
    { label: "Alamat", isCompleted: step > 1 },
    { label: "Penanggung Jawab", isCompleted: step > 2 },
    { label: "Tinjau & Submit", isCompleted: step > 3 },
  ];

  const renderStepForm = () => {
    const stepProps = {
      data: formData,
      onChange: handleChange,
    };

    switch (step) {
      case 0:
        return <Step1 {...stepProps} onNext={() => setStep(step + 1)} />;
      case 1:
        return <Step2 {...stepProps} onNext={() => setStep(step + 1)} onBack={() => setStep(step - 1)} />;
      case 2:
        return <Step4 {...stepProps} onNext={() => setStep(step + 1)} onBack={() => setStep(step - 1)} />;
    //   case 4:
    //     return <Step5 {...stepProps} onNext={() => setStep(step + 1)} onBack={() => setStep(step - 1)} />;
    //   case 5:
    //     return <Step6 {...stepProps} onNext={() => setStep(step + 1)} onBack={() => setStep(step - 1)} />;
      case 3:
        return (
          <Step7Review
            data={formData}
            onBack={() => setStep(step - 1)}
            onSubmit={() => {
              console.log("Form selesai!");
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Box w="100vw" minH="90vh" bg="gray.100" py={8}>
      <Container maxW="7xl">
        <Box
          bg="white"
          p={{ base: 4, md: 6 }}
          rounded="md"
          boxShadow="md"
          minH="80vh"
          display="flex"
          flexDirection="column"
        >
          <StepNavigation steps={steps} currentStep={step} onStepChange={(index) => setStep(index)} />

          <Flex justify="space-between" align="center" mb={6}>
            <Heading size="md">Formulir Pendaftaran Pasien</Heading>
            <Button as={Link} href="/Pasien" size="sm" variant="outline" colorScheme="gray">
              ← Kembali ke Daftar Pasien
            </Button>
          </Flex>

          <Box flexGrow={1} overflowY="auto">
            {renderStepForm()}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
