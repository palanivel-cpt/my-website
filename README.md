# AeroAssist - AI-Powered Airline Customer Service System

AeroAssist is a comprehensive airline customer support platform that combines AI-powered chatbot assistance with traditional customer service tools. The system provides both passenger-facing services and administrative tools for airline staff.

## Features

### For Passengers
- **AI Chatbot Support**: 24/7 instant assistance powered by GPT
- **Flight Status**: Real-time flight information and updates
- **Booking Management**: View, modify, and cancel bookings
- **Rebooking & Refunds**: Easy rebooking and refund request process
- **Baggage Help**: Report and track baggage issues
- **Travel Policies**: Comprehensive policy information and FAQ
- **Contact Support**: Multiple support channels including live chat

### For Administrators
- **Dashboard**: Overview of system metrics and recent activity
- **Flight Management**: Add, edit, and manage flight information
- **Passenger Queries**: Monitor and manage customer inquiries
- **Policies & Knowledge Base**: Manage policy documents and FAQ content
- **Chatbot Analytics**: Detailed analytics on chatbot performance
- **Notifications**: Send system-wide notifications to passengers
- **Settings**: System configuration and user management

## Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: EJS templating with Tailwind CSS
- **Authentication**: Session-based authentication
- **Database**: In-memory storage (easily replaceable with MongoDB/PostgreSQL)
- **AI Integration**: Ready for GPT API integration
- **Charts**: Chart.js for analytics visualization

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aeroassist
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build CSS**
   ```bash
   npx tailwindcss -i ./public/css/input.css -o ./public/css/output.css
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`

## Demo Credentials

### Admin Access
- **Username**: admin
- **Password**: admin123

### Passenger Access
- **Username**: passenger
- **Password**: pass123

## Project Structure

```
aeroassist/
├── public/
│   ├── css/
│   │   ├── input.css          # Tailwind source
│   │   └── output.css         # Compiled CSS
│   ├── js/
│   │   ├── main.js           # Common JavaScript
│   │   └── admin.js          # Admin-specific JavaScript
│   └── images/               # Static images
├── views/
│   ├── admin/                # Admin panel templates
│   │   ├── dashboard.ejs
│   │   ├── flights.ejs
│   │   ├── queries.ejs
│   │   ├── policies.ejs
│   │   ├── analytics.ejs
│   │   ├── notifications.ejs
│   │   └── settings.ejs
│   ├── passenger/            # Passenger interface templates
│   │   ├── home.ejs
│   │   ├── flight-status.ejs
│   │   ├── manage-booking.ejs
│   │   ├── rebooking-refunds.ejs
│   │   ├── baggage-help.ejs
│   │   ├── travel-policies.ejs
│   │   └── contact-support.ejs
│   └── login.ejs            # Login page
├── server.js                # Main server file
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
└── README.md              # This file
```

## Key Features Explained

### AI Chatbot Integration
The system includes a fully functional chatbot interface that can be easily integrated with GPT or other AI services. The chatbot provides:
- Intent recognition for common queries
- Context-aware responses
- Seamless escalation to human agents
- Multi-language support (ready for implementation)

### Role-Based Access Control
- **Admin Role**: Full access to management features, analytics, and system settings
- **Passenger Role**: Access to booking management, support features, and self-service options

### Responsive Design
The entire system is built with mobile-first responsive design principles:
- Works seamlessly on desktop, tablet, and mobile devices
- Touch-friendly interface elements
- Optimized layouts for different screen sizes

### Real-Time Features
- Live chat functionality
- Real-time notifications
- Dynamic content updates
- WebSocket-ready architecture

## API Endpoints

### Authentication
- `POST /login` - User authentication
- `GET /logout` - User logout

### Admin APIs
- `POST /api/flights` - Add new flight
- `POST /api/policies` - Add new policy
- `POST /api/notifications` - Send notification

### Chatbot API
- `POST /api/chatbot` - Send message to chatbot

## Customization

### Adding New Features
1. Create new routes in `server.js`
2. Add corresponding EJS templates in `views/`
3. Update navigation menus
4. Add any required JavaScript functionality

### Styling Customization
1. Modify `public/css/input.css` for custom styles
2. Update `tailwind.config.js` for theme customization
3. Rebuild CSS with `npx tailwindcss -i ./public/css/input.css -o ./public/css/output.css`

### Database Integration
The current system uses in-memory storage for demo purposes. To integrate with a real database:

1. Install database driver (e.g., `npm install mongodb` or `npm install pg`)
2. Replace the mock data arrays with database queries
3. Update CRUD operations to use database methods

## Production Deployment

### Environment Variables
Create a `.env` file with:
```
NODE_ENV=production
PORT=3000
SESSION_SECRET=your-secret-key
DATABASE_URL=your-database-url
GPT_API_KEY=your-openai-api-key
```

### Security Considerations
- Implement proper password hashing
- Add CSRF protection
- Use HTTPS in production
- Implement rate limiting
- Add input validation and sanitization

### Performance Optimization
- Enable gzip compression
- Implement caching strategies
- Optimize database queries
- Use CDN for static assets

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation and FAQ sections

## Future Enhancements

- Integration with real airline APIs
- Advanced AI features with GPT-4
- Mobile application
- Multi-language support
- Advanced analytics and reporting
- Integration with payment systems
- SMS and email notifications
- Voice assistant integration