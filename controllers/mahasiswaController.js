const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// CREATE - Tambah 
exports.createMahasiswa = async (req, res) => {
  try {
    const { name_mahasiswa, nim, alamat, no_hp, email } = req.body;
    const mahasiswa = await prisma.mahasiwa.create({
      data: { name_mahasiswa, nim, alamat, no_hp, email },
    });
    res.json({ message: 'Mahasiswa created successfully', mahasiswa });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ - Semua mahasiswa
exports.getAllMahasiswa = async (req, res) => {
  try {
    const mahasiswa = await prisma.mahasiswa.findMany();
    res.json(mahasiswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ - Mahasiswa by ID
exports.getMahasiswaById = async (req, res) => {
  try {
    const { id } = req.params;
    const mahasiswa = await prisma.mahasiswa.findUnique({
      where: { id: Number(id) },
    });
    if (!mahasiswa) return res.status(404).json({ message: 'Mahasiswa not found' });
    res.json(mahasiswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE - Mahasiswa by ID
exports.updateMahasiswa = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, nim, alamat, no_hp, email } = req.body;
    const mahasiswa = await prisma.mahasiswa.update({
      where: { id: Number(id) },
      data: { name, nim, alamat, no_hp, email: Number(no_hp,nim) },
    });
    res.json({ message: 'Mahasiswa updated successfully', mahasiswa });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE - Mahasiswa by ID
exports.deleteMahasiswa = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.mahasiswa.delete({ where: { id: Number(id) } });
    res.json({ message: 'Mahasiswa deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

