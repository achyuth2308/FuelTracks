this is the folderstructure

fueltracks/
│
├── tcp-server/                        # DEVICE COMMUNICATION LAYER
│   │
│   ├── server.js                      # TCP socket server
│   ├── socketManager.js               # Manage connected devices
│   ├── deviceRegistry.js              # IMEI ↔ socket mapping
│   │
│   ├── parsers/                       # Protocol parsers
│   │   ├── bstplParser.js
│   │   ├── alertParser.js
│   │   └── packetValidator.js
│   │
│   ├── handlers/                      # Incoming packet handlers
│   │   ├── gpsHandler.js
│   │   ├── alertHandler.js
│   │   └── fuelHandler.js
│   │
│   ├── services/
│   │   ├── deviceService.js
│   │   ├── fuelService.js
│   │   └── telemetryService.js
│   │
│   ├── utils/
│   │   ├── logger.js
│   │   ├── dateUtils.js
│   │   └── gpsUtils.js
│   │
│   └── constants/
│       └── protocolConstants.js
│
│
├── backend/                           # EXPRESS API SERVER
│   │
│   ├── server.js                      # Express app
│   │
│   ├── config/
│   │   ├── db.js
│   │   ├── jwt.js
│   │   └── env.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── vehicleRoutes.js
│   │   ├── fuelRoutes.js
│   │   ├── alertRoutes.js
│   │   └── telemetryRoutes.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── vehicleController.js
│   │   ├── fuelController.js
│   │   ├── alertController.js
│   │   └── telemetryController.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── vehicleService.js
│   │   ├── fuelService.js
│   │   ├── alertService.js
│   │   └── telemetryService.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── models/
│   │   ├── vehicleModel.js
│   │   ├── gpsModel.js
│   │   ├── fuelModel.js
│   │   └── alertModel.js
│   │
│   ├── sockets/                       # Socket.IO/WebSocket
│   │   └── liveTrackingSocket.js
│   │
│   └── utils/
│       ├── logger.js
│       └── responseHelper.js
│
│
├── frontend/                          # REACT FRONTEND
│   │
│   ├── public/
│   │
│   └── src/
│       │
│       ├── api/
│       │   ├── axiosInstance.js
│       │   ├── authApi.js
│       │   ├── vehicleApi.js
│       │   ├── fuelApi.js
│       │   └── telemetryApi.js
│       │
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── VehiclesPage.jsx
│       │   ├── FuelPage.jsx
│       │   └── AlertsPage.jsx
│       │
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── VehicleCard.jsx
│       │   ├── FuelChart.jsx
│       │   ├── AlertTable.jsx
│       │   └── LiveMap.jsx
│       │
│       ├── layouts/
│       │   └── DashboardLayout.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── hooks/
│       │   ├── useAuth.js
│       │   └── useSocket.js
│       │
│       ├── utils/
│       │   ├── dateUtils.js
│       │   └── fuelUtils.js
│       │
│       ├── styles/
│       │   └── globals.css
│       │
│       ├── App.jsx
│       └── main.jsx
│
│
├── database/
│   │
│   ├── schema.sql
│   ├── seed.sql
│   └── migrations/
│
│
├── docs/
│   │
│   ├── protocol/
│   │   ├── bstpl_protocol.pdf
│   │   └── ota_commands.pdf
│   │
│   ├── architecture/
│   │   └── system_design.md
│   │
│   └── api/
│       └── api_docs.md
│
│
├── simulators/                        # DEVICE TESTING
│   │
│   ├── bstplSimulator.js
│   └── fuelSimulator.js
│
│
├── logs/
│   ├── tcp.log
│   ├── api.log
│   └── error.log
│
│
├── .env
├── docker-compose.yml
├── README.md
└── package.json