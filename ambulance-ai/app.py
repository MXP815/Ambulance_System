import json
import math
from flask import Flask, request, jsonify

app = Flask(__name__)

# 模拟病情分析模型
def analyze_illness(illness_desc):
    """
    根据病情描述进行分析
    """
    illness_desc = illness_desc.lower()
    
    if any(keyword in illness_desc for keyword in ['胸痛', '胸闷', '心梗', '心脏']):
        return {
            "result": "疑似心血管疾病，建议立即就医。症状描述：可能为急性心肌梗死或心绞痛，请保持患者安静，避免活动，等待救护车到达。",
            "confidence": 0.85,
            "suggestion": "立即派车，优先选择配备心脏监护设备的救护车"
        }
    
    if any(keyword in illness_desc for keyword in ['中风', '偏瘫', '言语不清', '肢体麻木']):
        return {
            "result": "疑似脑血管疾病，建议立即就医。症状描述：可能为脑卒中，请让患者侧卧，保持呼吸通畅，等待救护车到达。",
            "confidence": 0.82,
            "suggestion": "立即派车，优先选择就近医院"
        }
    
    if any(keyword in illness_desc for keyword in ['呼吸困难', '喘不上气', '窒息']):
        return {
            "result": "疑似呼吸系统疾病，建议立即就医。症状描述：可能为哮喘发作或肺部感染，请保持患者舒适姿势，等待救护车到达。",
            "confidence": 0.78,
            "suggestion": "立即派车，准备氧气设备"
        }
    
    if any(keyword in illness_desc for keyword in ['外伤', '出血', '骨折', '摔伤']):
        return {
            "result": "疑似外伤，建议立即就医。症状描述：请止血包扎，固定骨折部位，等待救护车到达。",
            "confidence": 0.90,
            "suggestion": "立即派车，准备急救包和担架"
        }
    
    if any(keyword in illness_desc for keyword in ['腹痛', '呕吐', '腹泻']):
        return {
            "result": "疑似消化系统疾病，建议尽快就医。症状描述：可能为急性肠胃炎或其他腹部疾病，请让患者保持舒适姿势。",
            "confidence": 0.70,
            "suggestion": "尽快派车"
        }
    
    return {
        "result": "根据描述，建议尽快就医检查。请保持患者稳定，等待救护车到达。",
        "confidence": 0.50,
        "suggestion": "尽快派车"
    }

# 模拟智能调度推荐
def recommend_ambulance(call_lat, call_lng, illness_type, emergency_level):
    """
    根据位置和病情推荐最佳车辆
    """
    # 模拟车辆数据
    ambulances = [
        {"id": 1, "lat": 39.9042, "lng": 116.4074, "status": "available", "equipment": ["defibrillator", "oxygen"]},
        {"id": 2, "lat": 39.9142, "lng": 116.4174, "status": "available", "equipment": ["stretcher", "first_aid"]},
        {"id": 3, "lat": 39.8942, "lng": 116.3974, "status": "available", "equipment": ["defibrillator", "oxygen", "ECG"]},
        {"id": 4, "lat": 39.9242, "lng": 116.4274, "status": "busy", "equipment": ["stretcher"]},
        {"id": 5, "lat": 39.8842, "lng": 116.4374, "status": "available", "equipment": ["first_aid"]}
    ]
    
    available_ambulances = [amb for amb in ambulances if amb["status"] == "available"]
    
    if not available_ambulances:
        return {"ambulance_id": None, "message": "暂无可用车辆"}
    
    # 计算距离并排序
    def calculate_distance(lat1, lng1, lat2, lng2):
        R = 6371  # 地球半径(km)
        dLat = math.radians(lat2 - lat1)
        dLng = math.radians(lng2 - lng1)
        a = math.sin(dLat/2) * math.sin(dLat/2) + \
            math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * \
            math.sin(dLng/2) * math.sin(dLng/2)
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
        return R * c
    
    # 为每个车辆计算综合评分
    scored_ambulances = []
    for amb in available_ambulances:
        distance = calculate_distance(call_lat, call_lng, amb["lat"], amb["lng"])
        
        # 基础分数：距离越近分数越高
        score = max(0, 100 - distance * 10)
        
        # 根据紧急程度调整
        if emergency_level == 3:  # 危重
            score *= 1.2
        elif emergency_level == 2:  # 紧急
            score *= 1.1
        
        # 根据病情类型和设备匹配调整
        if illness_type and "心脏" in illness_type:
            if "defibrillator" in amb["equipment"]:
                score += 20
        
        scored_ambulances.append({"id": amb["id"], "score": score, "distance": distance})
    
    # 选择分数最高的车辆
    scored_ambulances.sort(key=lambda x: x["score"], reverse=True)
    best_ambulance = scored_ambulances[0]
    
    return {
        "ambulance_id": best_ambulance["id"],
        "score": round(best_ambulance["score"], 2),
        "distance_km": round(best_ambulance["distance"], 2),
        "message": "推荐成功"
    }

# 模拟到达时间预测
def predict_arrival_time(ambulance_lat, ambulance_lng, call_lat, call_lng):
    """
    预测救护车到达时间
    """
    R = 6371  # 地球半径(km)
    dLat = math.radians(call_lat - ambulance_lat)
    dLng = math.radians(call_lng - ambulance_lng)
    a = math.sin(dLat/2) * math.sin(dLat/2) + \
        math.cos(math.radians(ambulance_lat)) * math.cos(math.radians(call_lat)) * \
        math.sin(dLng/2) * math.sin(dLng/2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    distance = R * c
    
    # 假设平均速度 30km/h，加上红绿灯等待时间
    base_time = distance / 30 * 60  # 分钟
    traffic_factor = 1.3  # 交通拥堵系数
    
    arrival_time = int(round(base_time * traffic_factor))
    
    return {
        "arrival_time": arrival_time,
        "distance_km": round(distance, 2),
        "units": "minutes"
    }

@app.route('/api/ai/analyze', methods=['POST'])
def api_analyze():
    try:
        data = request.get_json()
        illness_desc = data.get('illness_desc', '')
        
        if not illness_desc:
            return jsonify({"error": "illness_desc is required"}), 400
        
        result = analyze_illness(illness_desc)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/ai/recommend', methods=['POST'])
def api_recommend():
    try:
        data = request.get_json()
        call_lat = data.get('call_lat')
        call_lng = data.get('call_lng')
        illness_type = data.get('illness_type', '')
        emergency_level = data.get('emergency_level', 1)
        
        if call_lat is None or call_lng is None:
            return jsonify({"error": "call_lat and call_lng are required"}), 400
        
        result = recommend_ambulance(call_lat, call_lng, illness_type, emergency_level)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/ai/predict', methods=['POST'])
def api_predict():
    try:
        data = request.get_json()
        ambulance_lat = data.get('ambulance_lat')
        ambulance_lng = data.get('ambulance_lng')
        call_lat = data.get('call_lat')
        call_lng = data.get('call_lng')
        
        if None in [ambulance_lat, ambulance_lng, call_lat, call_lng]:
            return jsonify({"error": "all coordinates are required"}), 400
        
        result = predict_arrival_time(ambulance_lat, ambulance_lng, call_lat, call_lng)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/ai/health', methods=['GET'])
def api_health():
    return jsonify({"status": "UP", "service": "AI Service", "version": "1.0.0"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)