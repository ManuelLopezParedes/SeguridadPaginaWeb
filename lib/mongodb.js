import { MongoClient, ServerApiVersion } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;
const MONGO_DB = process.env.MONGO_DB

// Configuración del cliente con la API estable
const client = new MongoClient(MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    // Conectar el cliente al servidor
    await client.connect();
    
    // Verificar la conexión
    await client.db("admin").command({ ping: 1 });
    console.log("Ping exitoso. Conectado a MongoDB!");
    
    const db = client.db(MONGO_DB);
    
    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
    
    // Cerrar el cliente en caso de error
    await client.close();
    throw error;
  }
}

// Función para probar la conexión (como en el ejemplo de Atlas)
export async function testConnection() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Ping exitoso. Conexión a MongoDB verificada!");
    return true;
  } catch (error) {
    console.error('Error en test de conexión:', error);
    return false;
  } finally {
    await client.close();
  }
}

// Obtener colección
export function getCollection(collectionName) {
  if (!cachedDb) {
    throw new Error('No hay conexión a la base de datos. Llama a connectToDatabase() primero.');
  }
  return cachedDb.collection(collectionName);
}

// Cerrar conexión
export async function closeConnection() {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log("🔌 Conexión a MongoDB cerrada");
  }
}

// Función para verificar el estado de la conexión
export function getConnectionStatus() {
  return {
    isConnected: !!cachedClient,
    database: cachedDb?.databaseName,
    client: cachedClient ? 'Conectado' : 'Desconectado'
  };
}