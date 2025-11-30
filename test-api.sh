#!/bin/bash

# Test Fresh Cart API Endpoints

echo "🧪 Testing Fresh Cart API..."
echo "================================"
echo ""

BASE_URL="http://localhost:5001/api"

# Test Categories
echo "📂 1. Testing GET /api/categories"
curl -s $BASE_URL/categories | python3 -m json.tool | head -20
echo ""
echo "================================"
echo ""

# Test Products
echo "🛒 2. Testing GET /api/products (first 3)"
curl -s "$BASE_URL/products?limit=3" | python3 -m json.tool | head -30
echo ""
echo "================================"
echo ""

# Test specific product
echo "🍎 3. Testing GET /api/products by category"
curl -s "$BASE_URL/products?category=fruits-vegetables" | python3 -m json.tool | head -20
echo ""
echo "================================"
echo ""

echo "✅ API tests completed!"
echo ""
echo "📝 Available endpoints:"
echo "   - GET  /api/categories"
echo "   - GET  /api/products"
echo "   - POST /api/auth/register"
echo "   - POST /api/auth/login"
echo "   - GET  /api/cart"
echo "   - GET  /api/orders"
echo ""
echo "📖 See API_DOCUMENTATION.md for all endpoints"
