from flask import Flask, jsonify
from flask_cors import CORS
import psycopg2
import os

app = Flask(__name__)
CORS(app)

def get_db_connection():
    conn = psycopg2.connect(
        host=os.environ['DB_HOST'],
        database=os.environ['DB_NAME'],
        user=os.environ['DB_USER'],
        password=os.environ['DB_PASSWORD']
    )
    return conn

@app.route('/api/images', methods=['GET'])
def get_images():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('SELECT id, title, description, image_url FROM images;')
        images = cur.fetchall()
        cur.close()
        conn.close()
        
        image_list = [{'id': row[0], 'title': row[1], 'description': row[2],'url': row[3]} for row in images]
        return jsonify(image_list)
        
    except KeyError as e:
        return jsonify({"error": f"Nedostaje environment varijabla: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
