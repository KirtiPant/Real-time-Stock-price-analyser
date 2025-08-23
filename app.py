from flask import Flask, jsonify
from flask_cors import CORS
import yfinance as yf

app = Flask(__name__)
CORS(app)

@app.route("/stock/<symbol>", methods=["GET"])
def get_stock_price(symbol):
    try:
        symbol = symbol.strip().upper()
        stock = yf.Ticker(symbol)

        data = stock.history(period="7d")
        if data.empty:
            return jsonify({"error": f"No data for symbol {symbol}"}), 404

        current_price = data["Close"].iloc[-1]
        past_prices = data["Close"].tolist()

        # Dummy prediction
        predicted_price = round(current_price * 1.02, 2)

        return jsonify({
            "symbol": symbol,
            "price": round(current_price, 2),
            "predicted_price": predicted_price,
            "history": [round(p, 2) for p in past_prices]
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
