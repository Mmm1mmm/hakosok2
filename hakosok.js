const express = require('express');
const router = express.Router();

const mysql = require('mysql'); // 追加

// データベースオブジェクトの取得
const db = new mysql.Database('HAKOSOK.db');

// GETアクセスの処理
router.get('/',(req, res, next) => {
  // データベースのシリアライズ
  db.serialize(() => {
    //レコードをすべて取り出す
    db.all("select * from sensor_gyro",(err, rows) => {
      // データベースアクセス完了時の処理
      if (!err) {
        var data = {
          title: 'HAKOSOK',
          content: rows // 取得したレコードデータ
        };
        res.render('gyro', data);
      }   
    }); 
  }); 
});

module.exports = router;