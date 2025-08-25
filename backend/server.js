// server.js

// --- IMPORTS ---
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/ProductModel');
const User = require('./models/UserModel');
const Order = require('./models/OrderModel');
const Message = require('./models/MessageModel'); // Import Message model

// --- INITIALIZATION ---
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- API ROUTES ---

// --- PRODUCTS API ---
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error(`Error fetching product ${req.params.id}:`, error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- AUTHENTICATION API ---
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const user = await User.create({ username, email, password });
        if (user) {
            res.status(201).json({ _id: user._id, username: user.username, email: user.email });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await user.matchPassword(password))) {
            res.json({
                id: user._id,
                username: user.username,
                email: user.email,
                address: user.address
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- USER PROFILE API ---
app.get('/api/users/profile/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

app.put('/api/users/profile/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.username = req.body.username || user.username;
            if (!user.address) user.address = {};
            if (req.body.address) {
                user.address.street = req.body.address.street || user.address.street;
                user.address.city = req.body.address.city || user.address.city;
                user.address.postalCode = req.body.address.postalCode || user.address.postalCode;
                user.address.country = req.body.address.country || user.address.country;
            }
            const updatedUser = await user.save();
            res.json({
                id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                address: updatedUser.address,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- ORDERS API ---
app.post('/api/orders', async (req, res) => {
    const { userId, items, total } = req.body;
    try {
        const order = new Order({ user: userId, orderItems: items, totalPrice: total });
        const createdOrder = await order.save();
        res.status(201).json({ message: 'Order placed successfully!', orderDetails: createdOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

app.get('/api/orders/myorders/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ user: req.params.userId });
        if (orders) {
            res.json(orders);
        } else {
            res.status(404).json({ message: 'No orders found for this user' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- CONTACT API ---
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;
    try {
        const newMessage = new Message({ name, email, message });
        await newMessage.save();
        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Error saving message:', error);
        res.status(500).json({ message: 'Failed to send message.' });
    }
});

// --- START SERVER ---
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Backend server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to the database. Server is not starting.", error);
    }
};

startServer();
