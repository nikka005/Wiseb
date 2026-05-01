#!/usr/bin/env python3
"""
Backend API Test Suite for Wise Clone
Tests all backend endpoints against REACT_APP_BACKEND_URL/api
"""
import requests
import sys
import os
from pathlib import Path

# Read backend URL from frontend/.env
def get_backend_url():
    env_path = Path(__file__).parent / "frontend" / ".env"
    with open(env_path) as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                return line.split("=", 1)[1].strip()
    raise ValueError("REACT_APP_BACKEND_URL not found in frontend/.env")

BASE_URL = get_backend_url() + "/api"
print(f"Testing backend at: {BASE_URL}\n")

# Test results tracking
passed = 0
failed = 0
test_results = []

def test(name, func):
    """Run a test and track results"""
    global passed, failed
    try:
        func()
        passed += 1
        test_results.append(f"✅ {name}")
        print(f"✅ {name}")
    except AssertionError as e:
        failed += 1
        test_results.append(f"❌ {name}: {str(e)}")
        print(f"❌ {name}: {str(e)}")
    except Exception as e:
        failed += 1
        test_results.append(f"❌ {name}: Unexpected error - {str(e)}")
        print(f"❌ {name}: Unexpected error - {str(e)}")

# Global token storage
auth_token = None

# ============================================================================
# AUTH TESTS
# ============================================================================

def test_admin_login_success():
    """POST /api/admin/login with valid credentials should return 200 with token"""
    global auth_token
    response = requests.post(
        f"{BASE_URL}/admin/login",
        json={"username": "admin", "password": "admin123"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    assert "access_token" in data, f"Missing access_token in response: {data}"
    assert data.get("token_type") == "bearer", f"Expected token_type='bearer', got {data.get('token_type')}"
    auth_token = data["access_token"]
    assert len(auth_token) > 0, "Token is empty"

def test_admin_login_bad_credentials():
    """POST /api/admin/login with bad credentials should return 401"""
    response = requests.post(
        f"{BASE_URL}/admin/login",
        json={"username": "admin", "password": "wrongpassword"}
    )
    assert response.status_code == 401, f"Expected 401, got {response.status_code}: {response.text}"

def test_admin_me_with_token():
    """GET /api/admin/me with Bearer token should return 200 with username"""
    assert auth_token is not None, "No auth token available (login test must pass first)"
    response = requests.get(
        f"{BASE_URL}/admin/me",
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    assert data.get("username") == "admin", f"Expected username='admin', got {data.get('username')}"

def test_admin_me_without_token():
    """GET /api/admin/me without token should return 401"""
    response = requests.get(f"{BASE_URL}/admin/me")
    assert response.status_code == 401, f"Expected 401, got {response.status_code}: {response.text}"

# ============================================================================
# PUBLIC READ TESTS
# ============================================================================

def test_get_settings():
    """GET /api/settings should return 200 with correct seed data"""
    response = requests.get(f"{BASE_URL}/settings")
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    # Verify required fields
    assert data.get("company_name") == "Rnock Digital LLC", f"Expected company_name='Rnock Digital LLC', got {data.get('company_name')}"
    assert "initials" in data, "Missing 'initials' field"
    assert data.get("total_balance") == 25.53, f"Expected total_balance=25.53, got {data.get('total_balance')}"
    assert data.get("total_currency") == "USD", f"Expected total_currency='USD', got {data.get('total_currency')}"
    assert data.get("earn_amount") == 75, f"Expected earn_amount=75, got {data.get('earn_amount')}"
    assert data.get("banner_visible") == True, f"Expected banner_visible=true, got {data.get('banner_visible')}"

def test_get_currencies():
    """GET /api/currencies should return 200 with at least 4 currencies"""
    response = requests.get(f"{BASE_URL}/currencies")
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert isinstance(data, list), f"Expected list, got {type(data)}"
    assert len(data) >= 4, f"Expected at least 4 currencies, got {len(data)}"
    
    # Check for required currency codes
    codes = [c.get("code") for c in data]
    for required in ["EUR", "GBP", "AUD", "USD"]:
        assert required in codes, f"Missing required currency: {required}"

def test_get_transactions():
    """GET /api/transactions should return 200 with at least 10 transactions"""
    response = requests.get(f"{BASE_URL}/transactions")
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert isinstance(data, list), f"Expected list, got {type(data)}"
    assert len(data) >= 10, f"Expected at least 10 transactions, got {len(data)}"
    
    # Verify first transaction has required fields
    if len(data) > 0:
        tx = data[0]
        required_fields = ["date", "date_group", "type", "party", "detail", "amount", "currency", "sign", "id"]
        for field in required_fields:
            assert field in tx, f"Missing required field '{field}' in transaction: {tx}"

# ============================================================================
# ADMIN SETTINGS UPDATE TESTS
# ============================================================================

def test_admin_update_settings():
    """PUT /api/admin/settings with Bearer token should update and return new values"""
    assert auth_token is not None, "No auth token available"
    
    # Update settings
    update_data = {
        "company_name": "Rnock Digital LLC v2",
        "earn_amount": 100
    }
    response = requests.put(
        f"{BASE_URL}/admin/settings",
        json=update_data,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    # Verify changes in response
    assert data.get("company_name") == "Rnock Digital LLC v2", f"Expected updated company_name, got {data.get('company_name')}"
    assert data.get("earn_amount") == 100, f"Expected updated earn_amount=100, got {data.get('earn_amount')}"
    
    # Verify changes persist via public endpoint
    response = requests.get(f"{BASE_URL}/settings")
    assert response.status_code == 200, f"Expected 200, got {response.status_code}"
    data = response.json()
    assert data.get("company_name") == "Rnock Digital LLC v2", "Changes not persisted"
    assert data.get("earn_amount") == 100, "Changes not persisted"
    
    # Restore original values
    restore_data = {
        "company_name": "Rnock Digital LLC",
        "earn_amount": 75
    }
    response = requests.put(
        f"{BASE_URL}/admin/settings",
        json=restore_data,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Failed to restore settings: {response.text}"

# ============================================================================
# CURRENCIES CRUD TESTS
# ============================================================================

created_currency_id = None

def test_currencies_create():
    """POST /api/admin/currencies with Bearer token should create currency"""
    global created_currency_id
    assert auth_token is not None, "No auth token available"
    
    new_currency = {
        "code": "INR",
        "amount": 1500.5,
        "order": 5
    }
    response = requests.post(
        f"{BASE_URL}/admin/currencies",
        json=new_currency,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code in [200, 201], f"Expected 200/201, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert "id" in data, f"Missing 'id' in response: {data}"
    assert data.get("code") == "INR", f"Expected code='INR', got {data.get('code')}"
    assert data.get("amount") == 1500.5, f"Expected amount=1500.5, got {data.get('amount')}"
    
    created_currency_id = data["id"]

def test_currencies_create_without_token():
    """POST /api/admin/currencies without token should return 401"""
    new_currency = {
        "code": "JPY",
        "amount": 1000,
        "order": 6
    }
    response = requests.post(
        f"{BASE_URL}/admin/currencies",
        json=new_currency
    )
    assert response.status_code == 401, f"Expected 401, got {response.status_code}: {response.text}"

def test_currencies_update():
    """PUT /api/admin/currencies/{id} with Bearer token should update currency"""
    assert auth_token is not None, "No auth token available"
    assert created_currency_id is not None, "No currency created to update"
    
    update_data = {"amount": 1750.25}
    response = requests.put(
        f"{BASE_URL}/admin/currencies/{created_currency_id}",
        json=update_data,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert data.get("amount") == 1750.25, f"Expected amount=1750.25, got {data.get('amount')}"
    assert data.get("code") == "INR", "Code should remain unchanged"

def test_currencies_delete():
    """DELETE /api/admin/currencies/{id} with Bearer token should delete currency"""
    assert auth_token is not None, "No auth token available"
    assert created_currency_id is not None, "No currency created to delete"
    
    response = requests.delete(
        f"{BASE_URL}/admin/currencies/{created_currency_id}",
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    
    # Verify currency no longer exists
    response = requests.get(f"{BASE_URL}/currencies")
    assert response.status_code == 200, "Failed to fetch currencies"
    currencies = response.json()
    ids = [c.get("id") for c in currencies]
    assert created_currency_id not in ids, "Currency still exists after deletion"

# ============================================================================
# TRANSACTIONS CRUD TESTS
# ============================================================================

created_transaction_id = None

def test_transactions_create():
    """POST /api/admin/transactions with Bearer token should create transaction"""
    global created_transaction_id
    assert auth_token is not None, "No auth token available"
    
    new_transaction = {
        "date": "30 Apr 2026",
        "date_group": "Today",
        "type": "received",
        "party": "Test Co",
        "detail": "Received",
        "amount": 9.99,
        "currency": "USD",
        "sign": "+",
        "sort_index": 99
    }
    response = requests.post(
        f"{BASE_URL}/admin/transactions",
        json=new_transaction,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code in [200, 201], f"Expected 200/201, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert "id" in data, f"Missing 'id' in response: {data}"
    assert data.get("party") == "Test Co", f"Expected party='Test Co', got {data.get('party')}"
    assert data.get("amount") == 9.99, f"Expected amount=9.99, got {data.get('amount')}"
    
    created_transaction_id = data["id"]

def test_transactions_create_without_token():
    """POST /api/admin/transactions without token should return 401"""
    new_transaction = {
        "date": "30 Apr 2026",
        "date_group": "Today",
        "type": "sent",
        "party": "Test",
        "detail": "Test",
        "amount": 5.0,
        "currency": "USD",
        "sign": "-",
        "sort_index": 100
    }
    response = requests.post(
        f"{BASE_URL}/admin/transactions",
        json=new_transaction
    )
    assert response.status_code == 401, f"Expected 401, got {response.status_code}: {response.text}"

def test_transactions_update():
    """PUT /api/admin/transactions/{id} with Bearer token should update transaction"""
    assert auth_token is not None, "No auth token available"
    assert created_transaction_id is not None, "No transaction created to update"
    
    update_data = {"amount": 19.99}
    response = requests.put(
        f"{BASE_URL}/admin/transactions/{created_transaction_id}",
        json=update_data,
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    data = response.json()
    
    assert data.get("amount") == 19.99, f"Expected amount=19.99, got {data.get('amount')}"
    assert data.get("party") == "Test Co", "Party should remain unchanged"

def test_transactions_delete():
    """DELETE /api/admin/transactions/{id} with Bearer token should delete transaction"""
    assert auth_token is not None, "No auth token available"
    assert created_transaction_id is not None, "No transaction created to delete"
    
    response = requests.delete(
        f"{BASE_URL}/admin/transactions/{created_transaction_id}",
        headers={"Authorization": f"Bearer {auth_token}"}
    )
    assert response.status_code == 200, f"Expected 200, got {response.status_code}: {response.text}"
    
    # Verify transaction no longer exists
    response = requests.get(f"{BASE_URL}/transactions")
    assert response.status_code == 200, "Failed to fetch transactions"
    transactions = response.json()
    ids = [t.get("id") for t in transactions]
    assert created_transaction_id not in ids, "Transaction still exists after deletion"

# ============================================================================
# RUN ALL TESTS
# ============================================================================

if __name__ == "__main__":
    print("=" * 80)
    print("WISE CLONE BACKEND API TEST SUITE")
    print("=" * 80)
    print()
    
    # Auth tests
    print("--- AUTH TESTS ---")
    test("Admin login with valid credentials", test_admin_login_success)
    test("Admin login with bad credentials", test_admin_login_bad_credentials)
    test("Admin /me with Bearer token", test_admin_me_with_token)
    test("Admin /me without token", test_admin_me_without_token)
    print()
    
    # Public read tests
    print("--- PUBLIC READ TESTS ---")
    test("GET /api/settings", test_get_settings)
    test("GET /api/currencies", test_get_currencies)
    test("GET /api/transactions", test_get_transactions)
    print()
    
    # Admin settings tests
    print("--- ADMIN SETTINGS TESTS ---")
    test("PUT /api/admin/settings (update and restore)", test_admin_update_settings)
    print()
    
    # Currencies CRUD tests
    print("--- CURRENCIES CRUD TESTS ---")
    test("POST /api/admin/currencies (create)", test_currencies_create)
    test("POST /api/admin/currencies without token (401)", test_currencies_create_without_token)
    test("PUT /api/admin/currencies/{id} (update)", test_currencies_update)
    test("DELETE /api/admin/currencies/{id} (delete)", test_currencies_delete)
    print()
    
    # Transactions CRUD tests
    print("--- TRANSACTIONS CRUD TESTS ---")
    test("POST /api/admin/transactions (create)", test_transactions_create)
    test("POST /api/admin/transactions without token (401)", test_transactions_create_without_token)
    test("PUT /api/admin/transactions/{id} (update)", test_transactions_update)
    test("DELETE /api/admin/transactions/{id} (delete)", test_transactions_delete)
    print()
    
    # Summary
    print("=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    print(f"Total: {passed + failed} | Passed: {passed} | Failed: {failed}")
    print()
    
    if failed > 0:
        print("FAILED TESTS:")
        for result in test_results:
            if result.startswith("❌"):
                print(result)
        print()
        sys.exit(1)
    else:
        print("✅ ALL TESTS PASSED!")
        sys.exit(0)
