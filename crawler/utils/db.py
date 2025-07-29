import mysql.connector
from mysql.connector import errorcode

class MySQLConnection:
    def __init__(self, host, user, password, database):
        self.conn = None
        self.cursor = None
        try:
            self.conn = mysql.connector.connect(
                host=host,
                user=user,
                password=password,
                database=database,
                charset='utf8mb4',
                use_unicode=True
            )
            self.cursor = self.conn.cursor()
            self.cursor.execute("SET NAMES utf8mb4;")
            self.cursor.execute("SET CHARACTER SET utf8mb4;")
            self.cursor.execute("SET character_set_connection=utf8mb4;")

        except mysql.connector.Error as err:
            if err.errno == errorcode.ER_ACCESS_DENIED_ERROR:
                print("잘못된 사용자명 또는 비밀번호")
            elif err.errno == errorcode.ER_BAD_DB_ERROR:
                print("존재하지 않는 데이터베이스")
            else:
                print(err)
            raise

    def commit(self):
        if self.conn:
            self.conn.commit()

    def close(self):
        if self.cursor:
            self.cursor.close()
        if self.conn:
            self.conn.close()
