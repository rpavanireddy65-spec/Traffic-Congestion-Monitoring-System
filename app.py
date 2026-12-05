from flask import Flask, jsonify, send_from_directory
import random

app = Flask(__name__)

roads = [
    "Main Road",
    "Market Road",
    "Bus Stand Road",
    "Railway Station Road",
    "Highway Road",
    "College Road"
]


def generate_traffic():

    traffic = []

    for road in roads:

        vehicles = random.randint(10, 150)

        density = min(100, int(vehicles / 150 * 100))

        speed = random.randint(10, 60)

        if density < 35:
            status = "Low"

        elif density < 70:
            status = "Medium"

        else:
            status = "High"

        traffic.append({

            "name": road,

            "vehicles": vehicles,

            "density": density,

            "speed": speed,

            "status": status

        })

    return traffic


@app.route("/")
def home():

    return send_from_directory(".", "index.html")


@app.route("/<path:filename>")
def static_files(filename):

    if filename in ["style.css", "script.js"]:
        return send_from_directory(".", filename)

    return "Not Found", 404


@app.route("/api/traffic")
def traffic_api():

    data = generate_traffic()

    return jsonify(data)


if __name__ == "__main__":

    print("Traffic Monitoring Server Started")

    app.run(debug=True)