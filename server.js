// api/server.ts
import express from 'express';
import cors from 'cors';
import { dbService } from './dbService'; // reuse your existing dbService.ts

const app = express();
app.use(cors());
app.use(express.json());

// Example endpoint – replicate for all operations
app.get('/api/pupils/:schoolId', async (req, res) => {
  const pupils = await dbService.getPupils(req.params.schoolId, req.query);
  res.json(pupils);
});

app.post('/api/pupils', async (req, res) => {
  const result = await dbService.addPupil(req.body);
  res.json(result);
});

// ... add all other routes (staff, marks, attendance, etc.)

app.listen(3001, () => console.log('API running on port 3001'));