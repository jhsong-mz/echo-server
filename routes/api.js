const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// GET /api/data 경로
router.get('/toss-card', (req, res) => {
    // 1. 파일 경로 설정 (절대경로 권장)
    const filePath = path.join(__dirname, '../json/toss-card.json');

    // 2. 파일 읽기
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('파일 읽기 실패:', err);
            return res.status(500).json({ error: '서버 내부 파일 읽기 오류' });
        }
        
        // 3. JSON 문자열을 파싱하여 응답
        const jsonData = JSON.parse(data);
        res.json(jsonData);
    });
});

module.exports = router;