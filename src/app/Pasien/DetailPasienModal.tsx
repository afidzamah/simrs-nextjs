"use client";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  HStack,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
} from "@chakra-ui/react";
import {
  AiOutlineUser,
  AiOutlineHome,
  AiOutlineInsurance,
  AiOutlineEnvironment,
  AiOutlineTeam,
  AiOutlineInfoCircle,
} from "react-icons/ai";
import InfoItem from "../components/InfoItem";
import InfoItemSelect from "../components/InfoItemSelect";

export default function DetailPasienModal({
  isOpen,
  onClose,
  selectedPasien,
  editData,
  setEditData,
  isEditing,
  setIsEditing,
  handleSave,
  pendidikanList,
  pekerjaanList,
  golongandarahList,
  jenisKelaminList,
  statusPerkawinanList,
  kebangsaanList,
  membershipList,
  etnisList,
  agamaList,
  negaraList,
  provinsiList,
  kabupatenList,
  kecamatanList,
  kelurahanList
}: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };
  

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="80%" scrollBehavior="inside">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Detail Pasien</ModalHeader>
        <ModalCloseButton />
        <ModalBody py={6}>
          <Tabs variant="unstyled" colorScheme="teal" isFitted>
            <TabList mb={4} gap={2}>
              <Tab _selected={{ bgGradient: "linear(to-tr, teal.400, teal.600)", color: "white", borderRadius: "md" }}>
                <AiOutlineUser /> &nbsp; Identitas
              </Tab>
              <Tab _selected={{ bgGradient: "linear(to-tr, teal.400, teal.600)", color: "white", borderRadius: "md" }}>
                <AiOutlineHome /> &nbsp; Alamat
              </Tab>
              {/* <Tab _selected={{ bgGradient: "linear(to-tr, teal.400, teal.600)", color: "white", borderRadius: "md" }}>
                <AiOutlineEnvironment /> &nbsp; Domisili
              </Tab> */}
              <Tab _selected={{ bgGradient: "linear(to-tr, teal.400, teal.600)", color: "white", borderRadius: "md" }}>
                <AiOutlineTeam /> &nbsp; Penanggung Jawab
              </Tab>
              
            </TabList>

            <TabPanels>
              {/* IDENTITAS */}
              <TabPanel>
                <SimpleGrid columns={[1, 2]} spacing={4}>
                  <InfoItemSelect
                    label="Kebangsaan"
                    name="kebangsaan_id"
                    value={editData?.kebangsaan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = kebangsaanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        kebangsaan_id: selectedId,
                        kebangsaan: selectedItem,
                      })); 
                    }}
                    options={kebangsaanList}
                  />
                  <InfoItem label="Nama" name="nama" value={editData?.nama} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="NIK" name="nik" value={editData?.nik} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Tempat Lahir" name="tempat_lahir" value={editData?.tempat_lahir} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Tanggal Lahir" name="tanggal_lahir" value={editData?.tanggal_lahir} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Email" name="email" value={editData?.email} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Jenis Kelamin" name="jenis_kelamin" value={editData?.jenis_kelamin} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItemSelect
                    label="Jenis Kelamin"
                    name="jenis_kelamin_id"
                    value={editData?.jenis_kelamin?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = jenisKelaminList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        jenis_kelamin_id: selectedId,
                        jenis_kelamin: selectedItem,
                      })); 
                    }}
                    options={jenisKelaminList}
                  />
                  <InfoItemSelect
                    label="Negara"
                    name="negara_id"
                    value={editData?.negara?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = negaraList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        negara_id: selectedId,
                        negara: selectedItem,
                      })); 
                    }}
                    options={negaraList}
                  />
                  
                  <InfoItem label="No HP" name="no_hp" value={editData?.no_hp} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Membership" name="membership" value={editData?.membership} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItemSelect
                    label="Membership"
                    name="membership_id"
                    value={editData?.membership?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = membershipList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        membership_id: selectedId,
                        membership: selectedItem,
                      })); 
                    }}
                    options={membershipList}
                  />
                  {/* <InfoItem label="Agama" name="agama" value={editData?.agama} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItemSelect
                  label="Agama"
                  name="agama_id"
                  value={editData?.agama?.id}
                  isEditing={isEditing}
                  onChange={(e) => {
                    const selectedId = parseInt(e.target.value);
                    const selectedItem = agamaList.find((p :{id: number; nama:string })=> p.id === selectedId);
                    setEditData((prev: any)=> ({
                      ...prev,
                      agama_id:selectedId,
                      agama:selectedItem,

                    }));
                  }}
                  options={agamaList}
                  />

                  <InfoItemSelect
                    label="Status Perkawinan"
                    name="status_perkawinan_id"
                    value={editData?.status_perkawinan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = statusPerkawinanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        status_perkawinan_id: selectedId,
                        status_perkawinan: selectedItem,
                      }));
                    }}
                    options={statusPerkawinanList}
                  />
                  <InfoItemSelect
                    label="Golongan Darah"
                    name="golongan_darah_id"
                    value={editData?.golongan_darah?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = golongandarahList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        golongan_darah_id: selectedId,
                        golongan_darah: selectedItem,
                      }));
                    }}
                    options={golongandarahList}
                  />
                  <InfoItemSelect
                    label="Pendidikan"
                    name="pendidikan_id"
                    value={editData?.pendidikan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = pendidikanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        pendidikan_id: selectedId,
                        pendidikan: selectedItem,
                      }));
                    }}
                    options={pendidikanList}
                  />
                  <InfoItemSelect
                    label="Pekerjaan"
                    name="pekerjaan_id"
                    value={editData?.pekerjaan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = pekerjaanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        pekerjaan_id: selectedId,
                        pekerjaan: selectedItem,
                      }));
                    }}
                    options={pekerjaanList}
                  />
                  {/* <InfoItem label="Etnis" name="etnis" value={editData?.etnis} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItemSelect
                    label="Etnis"
                    name="etnis_id"
                    value={editData?.etnis?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = etnisList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        etnis_id: selectedId,
                        etnis: selectedItem,
                      }));
                    }}
                    options={etnisList}
                  />
                </SimpleGrid>
              </TabPanel>

              {/* ALAMAT */}
              {/* <TabPanel>
                <SimpleGrid columns={[1, 2]} spacing={4}>
                  <InfoItem label="Negara" name="negara" value={editData?.negara} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="No Telp Rumah" name="no_telp_rumah" value={editData?.no_telp_rumah} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Email" name="email" value={editData?.email} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Nama Ayah" name="nama_ayah" value={editData?.nama_ayah} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Nama Ibu" name="nama_ibu" value={editData?.nama_ibu} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Nama Suami/Istri" name="nama_suami_istri" value={editData?.nama_suami_istri} isEditing={isEditing} onChange={handleChange} />
                </SimpleGrid>
              </TabPanel> */}

            

              {/* DOMISILI */}
              <TabPanel>
                <SimpleGrid columns={[1, 2]} spacing={4}>
                  <InfoItem label="Alamat Lengkap" name="alamat_lengkap" value={editData?.alamat_lengkap} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="RT" name="rt" value={editData?.rt} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="RW" name="rw" value={editData?.rw} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Kode Pos" name="kode_pos" value={editData?.kode_pos} isEditing={isEditing} onChange={handleChange} />
                  <InfoItemSelect
                    label="Provinsi"
                    name="provinsi_id"
                    value={editData?.provinsi?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = provinsiList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        provinsi_id: selectedId,
                        provinsi: selectedItem,
                      }));
                    }}
                    options={provinsiList}
                  />
                  <InfoItemSelect
                    label="Kabupaten"
                    name="kabupaten_id"
                    value={editData?.kabupaten?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = kabupatenList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        kabupaten_id: selectedId,
                        kabupaten: selectedItem,
                      }));
                    }}
                    options={kabupatenList}
                  />
                  <InfoItemSelect
                    label="Kecamatan"
                    name="kecamatan_id"
                    value={editData?.kecamatan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = kecamatanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        kecamatan_id: selectedId,
                        kecamatan: selectedItem,
                      }));
                    }}
                    options={kecamatanList}
                  />
                  <InfoItemSelect
                    label="Kelurahan"
                    name="kelurahan_id"
                    value={editData?.kelurahan?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = kelurahanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        kelurahan_id: selectedId,
                        kelurahan: selectedItem,
                      }));
                    }}
                    options={kelurahanList}
                  />
                  <InfoItem label="No Telp Rumah" name="no_telp_rumah" value={editData?.no_telp_rumah} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Email" name="email" value={editData?.email} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItem label="Nama Ayah" name="nama_ayah" value={editData?.nama_ayah} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Nama Ibu" name="nama_ibu" value={editData?.nama_ibu} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Nama Suami/Istri" name="nama_suami_istri" value={editData?.nama_suami_istri} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Kelurahan" name="kelurahan" value={editData?.kelurahan} isEditing={isEditing} onChange={handleChange} /> */}

                </SimpleGrid>
              </TabPanel>

              {/* PENANGGUNG JAWAB */}
              `<TabPanel>
                <SimpleGrid columns={[1, 2]} spacing={4}>
                  <InfoItem label="Nama PJ" name="nama_pj" value={editData?.nama_pj} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="Hubungan" name="hubungan_pj" value={editData?.hubungan_pj} isEditing={isEditing} onChange={handleChange} />
                  <InfoItem label="No HP PJ" name="no_hp_pj" value={editData?.no_hp_pj} isEditing={isEditing} onChange={handleChange} />
                  <InfoItemSelect
                    label="Jenis Kelamin"
                    name="jenis_kelamin_pj_id"
                    value={editData?.jenis_kelamin_pj?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = jenisKelaminList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        jenis_kelamin_id: selectedId,
                        jenis_kelamin: selectedItem,
                      })); 
                    }}
                    options={jenisKelaminList}
                  />
                  <InfoItemSelect
                    label="Perkerjaan PJ"
                    name="pekerjaan_pj_id"
                    value={editData?.pekerjaan_pj?.id}
                    isEditing={isEditing}
                    onChange={(e) => {
                      const selectedId = parseInt(e.target.value);
                      const selectedItem = pekerjaanList.find((p:{ id: number; nama: string }) => p.id === selectedId);
                      setEditData((prev: any) => ({
                        ...prev,
                        jenis_kelamin_id: selectedId,
                        jenis_kelamin: selectedItem,
                      })); 
                    }}
                    options={pekerjaanList}
                  />
                  {/* <InfoItem label="Jenis Kelamin PJ" name="jenis_kelamin_pj" value={editData?.jenis_kelamin_pj} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItem label="Umur PJ" name="umur_pj" value={editData?.umur_pj} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Pekerjaan PJ" name="pekerjaan_pj" value={editData?.pekerjaan_pj} isEditing={isEditing} onChange={handleChange} /> */}
                  <InfoItem label="Bahasa Sehari-hari" name="bahasa_seharihari" value={editData?.bahasa_seharihari} isEditing={isEditing} onChange={handleChange} />
                  {/* <InfoItem label="Alamat PJ" name="alamat_pj" value={editData?.alamat_pj} isEditing={isEditing} onChange={handleChange} /> */}
                </SimpleGrid>
              </TabPanel>`
            </TabPanels>

            <HStack justify="end" mb={4}>
              {!isEditing ? (
                <Button size="sm" onClick={() => setIsEditing(true)} colorScheme="blue">Edit</Button>
              ) : (
                <>
                  <Button size="sm" onClick={handleSave} colorScheme="green">Simpan</Button>
                  <Button size="sm" onClick={() => {
                    setIsEditing(false);
                    setEditData(selectedPasien);
                  }}>Batal</Button>
                </>
              )}
            </HStack>
          </Tabs>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
