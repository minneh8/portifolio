import { Router } from 'express';
import { contactController } from '../controllers/contact.controller';
import { health, profileController } from '../controllers/profile.controller';
import { projectsController } from '../controllers/projects.controller';
import { skillsController } from '../controllers/skills.controller';

const router = Router();

router.get('/health', health);
router.get('/profile', profileController);
router.get('/projects', projectsController);
router.get('/skills', skillsController);
router.post('/contact', contactController);

export default router;
