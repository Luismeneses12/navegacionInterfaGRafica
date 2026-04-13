from flask import Flask, jsonify, request
from flask_cors import CORS
from  flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String
from flask_mysqldb import MySQL


app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///ssgv.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False




db = SQLAlchemy(app)

class TablaEjemplo(db.Model):
    id = db.Column(Integer, primary_key=True)
    nombre = db.Column(String(50), nullable=False)
    cantidad = db.Column(Integer, nullable=False)

class Producto(db.Model):
    id = db.Column(Integer, primary_key=True)
    nombre = db.Column(String(50), nullable=False)
    cantidad = db.Column(Integer, nullable=False)

class User(db.Model):
    id = db.Column(Integer, primary_key=True)
    username = db.Column(String(50), nullable=False)
    password = db.Column(String(50), nullable=False)

class Proveedor(db.Model):
    id = db.Column(Integer, primary_key=True)
    nombre = db.Column(String(50), nullable=False)
    contacto = db.Column(String(50), nullable=False)

class Intermedio(db.Model):
    id = db.Column(Integer, primary_key=True)
    producto_id = db.Column(Integer, db.ForeignKey('producto.id'), nullable=False)
    proveedor_id = db.Column(Integer, db.ForeignKey('proveedor.id'), nullable=False)
    user_id = db.Column(Integer, db.ForeignKey('user.id'), nullable=False)

class forularios(db.Model):
    id = db.Column(Integer, primary_key=True, autoincrement=True, unique=True)
    nombre = db.Column(String(50), nullable=False)
    apellido = db.Column(String(50), nullable=False)
    correo = db.Column(String(50), nullable=False)
    contraseña = db.Column(String(50), nullable=False)
    fecha_nacimiento = db.Column(String(50), nullable=False)




with app.app_context():
    db.create_all()
# linea de codifo par la tabla  formulario 
@app.route("/post_formulario", methods=["POST"])
def post_formulario():
    res = request.get_json()
    new_formulario = forularios(
        nombre=res['nombre'],
        apellido=res['apellido'],
        correo=res['correo'],
        contraseña=res['contraseña'],
        fecha_nacimiento=res['fecha_nacimiento']
    )
    db.session.add(new_formulario)
    db.session.commit()
    return jsonify({"message": "Formulario creado exitosamente"})
# metofo get para  ingresar a  la pagina 
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    
    correo = data.get('correo')
    contraseña = data.get('contraseña')
    usuario_encontrado = forularios.query.filter_by(
        correo=correo,
        contraseña=contraseña).first()
    if usuario_encontrado:
        return jsonify({"message": "Inicio de sesión exitoso"})
    else:
        return jsonify({"message": "Correo o contraseña incorrectos"}),401
    

@app.route("/", methods=["GET"])
def home():
    return "Hola, esta es la API de inventario" 

@app.route("/post_user", methods=["POST"])
def postuser():
    res = request.get_json()
    new_user = User(
        id=res['id'],
        username=res['username'],
        password=res['password']
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "Usuario creado exitosamente"})

@app.route("/getUsuario",methods=["Get"])
def getUsuario():
    query = User.query.all()
    result = []
    for user in query:
        result.append({
            "id": user.id,
            "username": user.username,
            "password": user.password
        })

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)    