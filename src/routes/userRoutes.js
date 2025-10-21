import express from 'express';
import { getUsers, uploadAvatar, updateProfile } from '../controllers/userController.js';
import { verifyToken } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Endpoint untuk manajemen user dan profil
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Ambil semua data user (hanya bisa diakses jika sudah login)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mengambil daftar user
 */
router.get('/', verifyToken, getUsers);

/**
 * @swagger
 * /api/users/avatar:
 *   post:
 *     summary: Upload foto profil ke Cloudinary
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Foto profil berhasil diunggah
 */
router.post('/avatar', verifyToken, upload.single('file'), uploadAvatar);

/**
 * @swagger
 * /api/users/profile:
 *   put:
 *     summary: Update profil user yang sedang login
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: johndoe
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 example: newpassword123
 *     responses:
 *       200:
 *         description: Profil berhasil diperbarui
 */
router.put('/profile', verifyToken, updateProfile);

export default router;
