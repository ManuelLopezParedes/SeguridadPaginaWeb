import { connectToDatabase } from '../../lib/mongodb';
import bcrypt from 'bcrypt';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Método no permitido' });
  }

  try {
    const { nombre, email, password } = req.body;

    // Validaciones básicas
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'La contraseña es demasiado corta' });
    }

    // Conectar a la base de datos
    const { db } = await connectToDatabase();

    // Verificar si el usuario ya existe
    const existingUser = await db.collection('user').findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'El usuario ya existe' });
    }

    // Encrpitamos la contraseña
    const salt = 10;
    const hash = await bcrypt.hash(password,salt);

    // Insertar el nuevo usuario (sin encriptar por ahora)
    const result = await db.collection('user').insertOne({
      nombre,
      email,
      password: hash,
      rol: "Usuario"
    });

    res.status(201).json({ 
      message: 'Usuario creado exitosamente',
      userId: result.insertedId 
    });
    
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
}