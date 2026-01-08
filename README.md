# Login App / Aplicativo de Login

## English

A full-stack authentication application built with React (frontend) and Node.js/Express (backend). Features user registration, login, password recovery, and social authentication via Google, Facebook, and Apple. Includes integration with MongoDB for data persistence.

### Features
- User registration and login with email/password
- Password recovery (forgot password)
- Social login with Google, Facebook, and Apple
- JWT-based authentication
- Responsive UI with Tailwind CSS
- RESTful API backend
- MongoDB integration for user data storage

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud via MongoDB Atlas)
- API keys for social login (Google, Facebook, Apple)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Zjohnys/Login-React.git
   cd Login-React
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file in the `backend` folder with the following variables:
     ```
     PORT=5000
     JWT_SECRET=your_jwt_secret_here
     MONGODB_URI=mongodb://localhost:27017/loginapp  # or your MongoDB Atlas URI
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     FACEBOOK_APP_ID=your_facebook_app_id
     FACEBOOK_APP_SECRET=your_facebook_app_secret
     APPLE_CLIENT_ID=your_apple_client_id
     APPLE_TEAM_ID=your_apple_team_id
     APPLE_KEY_ID=your_apple_key_id
     APPLE_PRIVATE_KEY=your_apple_private_key
     ```
   - Start the backend:
     ```bash
     npm start  # or npm run dev for development
     ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Access the app:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Project Structure
```
Login-React/
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables (not committed)
├── frontend/
│   ├── src/
│   │   ├── App.tsx        # Main React app
│   │   ├── components/    # UI components (Login, Signup, etc.)
│   │   └── main.tsx       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── vite.config.ts     # Vite configuration
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

### API Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Send password reset email
- `GET /auth/google` - Google OAuth
- `GET /auth/facebook` - Facebook OAuth
- `GET /auth/apple` - Apple OAuth

### Usage
1. Register a new account or login with existing credentials.
2. Use social login buttons for OAuth authentication.
3. If you forget your password, use the "Forgot Password" feature (requires email setup).

### Contributing
1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Commit changes: `git commit -m 'Add feature'`.
4. Push to branch: `git push origin feature-name`.
5. Open a pull request.

### License
This project is licensed under the ISC License.

---

## Português

Um aplicativo de autenticação full-stack construído com React (frontend) e Node.js/Express (backend). Inclui registro de usuário, login, recuperação de senha e autenticação social via Google, Facebook e Apple. Integração com MongoDB para persistência de dados.

### Recursos
- Registro e login de usuário com email/senha
- Recuperação de senha (esqueci a senha)
- Login social com Google, Facebook e Apple
- Autenticação baseada em JWT
- UI responsiva com Tailwind CSS
- API RESTful no backend
- Integração com MongoDB para armazenamento de dados do usuário

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn
- MongoDB (local ou nuvem via MongoDB Atlas)
- Chaves de API para login social (Google, Facebook, Apple)

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Zjohnys/Login-React.git
   cd Login-React
   ```

2. **Configuração do Backend:**
   ```bash
   cd backend
   npm install
   ```
   - Crie um arquivo `.env` na pasta `backend` com as seguintes variáveis:
     ```
     PORT=5000
     JWT_SECRET=sua_chave_jwt_aqui
     MONGODB_URI=mongodb://localhost:27017/loginapp  # ou sua URI do MongoDB Atlas
     GOOGLE_CLIENT_ID=seu_google_client_id
     GOOGLE_CLIENT_SECRET=seu_google_client_secret
     FACEBOOK_APP_ID=seu_facebook_app_id
     FACEBOOK_APP_SECRET=seu_facebook_app_secret
     APPLE_CLIENT_ID=seu_apple_client_id
     APPLE_TEAM_ID=seu_apple_team_id
     APPLE_KEY_ID=seu_apple_key_id
     APPLE_PRIVATE_KEY=sua_chave_privada_apple
     ```
   - Inicie o backend:
     ```bash
     npm start  # ou npm run dev para desenvolvimento
     ```

3. **Configuração do Frontend:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Acesse o app:**
   - Frontend: http://localhost:5173
   - API do Backend: http://localhost:5000

### Estrutura do Projeto
```
Login-React/
├── backend/
│   ├── server.js          # Arquivo principal do servidor
│   ├── package.json       # Dependências do backend
│   └── .env               # Variáveis de ambiente (não commitado)
├── frontend/
│   ├── src/
│   │   ├── App.tsx        # App React principal
│   │   ├── components/    # Componentes UI (Login, Signup, etc.)
│   │   └── main.tsx       # Ponto de entrada
│   ├── package.json       # Dependências do frontend
│   └── vite.config.ts     # Configuração do Vite
├── .gitignore             # Regras de ignore do Git
└── README.md              # Este arquivo
```

### Endpoints da API
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login do usuário
- `POST /api/auth/forgot-password` - Enviar email de redefinição de senha
- `GET /auth/google` - OAuth do Google
- `GET /auth/facebook` - OAuth do Facebook
- `GET /auth/apple` - OAuth da Apple

### Uso
1. Registre uma nova conta ou faça login com credenciais existentes.
2. Use os botões de login social para autenticação OAuth.
3. Se esquecer a senha, use o recurso "Esqueci a Senha" (requer configuração de email).

### Contribuição
1. Faça um fork do repositório.
2. Crie uma branch de feature: `git checkout -b nome-da-feature`.
3. Commit das mudanças: `git commit -m 'Adicionar feature'`.
4. Push para a branch: `git push origin nome-da-feature`.
5. Abra um pull request.

### Licença
Este projeto está licenciado sob a Licença ISC.