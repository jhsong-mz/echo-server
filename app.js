const express = require('express');
const app = express();
const apiRouter = require('./routes/api'); // 분리한 파일 불러오기
const port = 3000;

// 미들웨어로 라우터 등록
// '/api'라는 접두사(Prefix)를 붙여 관리하는 것이 좋습니다.
app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.send('Hello World! VS Code에서 노드 서버 실행 성공!');
});

app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});