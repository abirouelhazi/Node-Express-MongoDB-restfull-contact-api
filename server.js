// server.js
import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const mongoUrl = "mongodb://localhost:27017";
const databaseName = "DBContact";
let db;

const PORT = 3000;

// Lancer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur running on http://localhost:${PORT}`);
});

// Connexion à MongoDB
async function connectToDB() {
    try {   
        const client = new MongoClient(mongoUrl);
        await client.connect();
        db = client.db(databaseName);
        console.log("✅ Connected to MongoDB");
    } catch (error) {
        console.log("Database connection failed:", error);
        process.exit(1);
    }
}
await connectToDB();


// ---------------- ROUTES ---------------- //

// 1️⃣ GET : tous les contacts
app.get('/contacts', async (req, res) => {
    try {
        const contacts = await db.collection("contact").find().toArray();
        res.json(contacts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur serveur" });
    }
});

// 2️⃣ GET : contact par ID
app.get('/contacts/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const contact = await db.collection("contact").findOne({ _id: new ObjectId(id) });
        if (!contact) {
            return res.status(404).json({ message: "Contact non trouvé" });
        }
        res.json(contact);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Impossible de récupérer le contact" });
    }
}); 

// 3️⃣ POST : ajouter un contact
app.post('/contacts', async (req, res) => {
    try {
        const addContact = req.body;
        if (!addContact || !addContact.name) {
            return res.status(400).json({ message: "Les données du contact sont manquantes" });
        }
        const result = await db.collection("contact").insertOne(addContact);
        res.json({ message: "Contact ajouté avec succès", insertedId: result.insertedId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Impossible d'ajouter le contact" });
    }
});

// 4️⃣ PUT : modifier un contact par ID
app.put('/contacts/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;

        if (!updatedData || Object.keys(updatedData).length === 0) {
            return res.status(400).json({ message: "Aucune donnée à mettre à jour" });
        }

        const result = await db.collection("contact").updateOne(
            { _id: new ObjectId(id) },
            { $set: updatedData }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Contact non trouvé" });
        }

        res.json({ message: "Contact mis à jour avec succès", modifiedCount: result.modifiedCount });
    } catch (error) {
        console.error("Erreur lors de la mise à jour :", error);
        res.status(500).json({ message: "Update impossible" });
    }
});

// 5️⃣ DELETE : supprimer un contact par ID
app.delete('/contacts/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const result = await db.collection("contact").deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Contact non trouvé" });
        }

        res.json({ message: "Contact supprimé avec succès" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Suppression impossible" });
    }
});
