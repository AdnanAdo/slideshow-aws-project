from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename
import psycopg2
import os
import boto3

app = Flask(__name__)
CORS(app)

S3_BUCKET = os.environ.get('S3_BUCKET_NAME')
AWS_REGION = os.environ.get('AWS_REGION', 'us-east-1')

s3_client = boto3.client(
    's3',
    aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
    aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
    aws_session_token=os.environ.get('AWS_SESSION_TOKEN'),
    region_name=AWS_REGION
)

def get_db_connection():
    conn = psycopg2.connect(
        host=os.environ['DB_HOST'],
        database=os.environ['DB_NAME'],
        user=os.environ['DB_USER'],
        password=os.environ['DB_PASSWORD']
    )
    return conn

def init_db():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS images (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                image_url VARCHAR(255) NOT NULL
            );
        """)
        conn.commit()
        cur.close()
        conn.close()
        print("Tabela 'images' je uspješno provjerena/kreirana!")
    except Exception as e:
        print(f"Greška pri kreiranju tabele: {e}")

@app.route('/api/images', methods=['GET'])
def get_images():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('SELECT id, title, description, image_url FROM images ORDER BY id ASC;')
        images = cur.fetchall()
        cur.close()
        conn.close()
        
        image_list = [{'id': row[0], 'title': row[1], 'description': row[2], 'url': row[3]} for row in images]
        return jsonify(image_list)
        
    except KeyError as e:
        return jsonify({"error": f"Nedostaje environment varijabla: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/upload', methods=['POST'])
def upload_image():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'Nije poslana slika'}), 400
            
        file = request.files['image']
        title = request.form.get('title')
        description = request.form.get('description')

        if file.filename == '' or not title or not description:
            return jsonify({'error': 'Nedostaju podaci (slika, naslov ili opis)'}), 400

        filename = secure_filename(file.filename)
        s3_client.upload_fileobj(
            file,
            S3_BUCKET,
            filename,
            ExtraArgs={'ContentType': file.content_type}
        )
        
        image_url = f"https://{S3_BUCKET}.s3.{AWS_REGION}.amazonaws.com/{filename}"

        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            'INSERT INTO images (title, description, image_url) VALUES (%s, %s, %s)',
            (title, description, image_url)
        )
        conn.commit()
        cur.close()
        conn.close()

        return jsonify({'message': 'Grad uspješno dodan!', 'url': image_url}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=5000, debug=True)