from flask import Flask, render_template, request, jsonify
from datetime import datetime, timedelta

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/add_task', methods=['POST'])
def add_task():
    data = request.get_json()
    
    task_name = data.get('task', 'untitled task')
    days = float(data.get('days', 0))    
    hours = float(data.get('hours', 0))
    minutes = float(data.get('minutes', 0))
    seconds = float(data.get('seconds', 0))

    today = datetime.now()
    set_time = today + timedelta(days=days, hours=hours, minutes=minutes, seconds=seconds)
    
    current_time = today.strftime("%d-%m-%Y %H:%M:%S")
    deadline_time = set_time.strftime("%d-%m-%Y %H:%M:%S")

    return jsonify({
        'message': "***Task Saved Successfully***",
        'task': task_name,
        'created_at': current_time,
        'deadline_at': deadline_time
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)