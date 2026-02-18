from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

from src.data_base_collection import *
from src.get_data_base_data import *

to_get_table_sch()

for module_name, list_of_module in dict_of_all_modules.items():
    to_get_list_of_module_items(module_name, list_of_module)

# ---------------------------
# MODULES
# ---------------------------
@app.route("/api/modules")
def modules():
    return jsonify(get_the_list_of_module(MODULE_NAME))

# ---------------------------
# SUBMODULES
# ---------------------------
@app.route("/api/submodules")
def submodules():
    module_name = request.args.get("module")

    if module_name == "Preadmission":
        sub_module = PREADMISSION_MODULE_KEWORDS
    elif module_name in ("Admission", "Entry"):
        sub_module = ADMISSION_MODULE_KEWORDS
    elif module_name in ("Fees", "Charges"):
        sub_module = FEES_MODULE_KEYWORDS
    elif module_name == "Exam":
        sub_module = EXAM_MODULE_KEYWORDS
    elif module_name == "HRMS":
        sub_module = HRMS_MODULE_KEYWORDS
    elif module_name == "Inventory":
        sub_module = INVENTORY_MODULE_KEYWORDS
    else:
        return jsonify([])

    return jsonify(get_the_list_of_module(sub_module))

# ---------------------------
# STEP-3 SUGGESTIONS (GET)
# ---------------------------
@app.route("/api/search-options")
def search_options():
    module = request.args.get("module")
    sub = request.args.get("submodule")

    sub_module_db = None

    if module == "Preadmission" and sub in get_the_list_of_module(PREADMISSION_MODULE_KEWORDS):
        sub_module_db = PREADMISSON_DB

    elif module in ("Admission", "Entry") and sub in get_the_list_of_module(ADMISSION_MODULE_KEWORDS):
        sub_module_db = ADMISSION_DB

    elif module in ("Fees", "Charges") and sub in get_the_list_of_module(FEES_MODULE_KEYWORDS):
        sub_module_db = FEES_DB

    elif module == "HRMS" and sub in get_the_list_of_module(HRMS_MODULE_KEYWORDS):
        sub_module_db = HRMS_DB

    elif module == "Exam" and sub in get_the_list_of_module(EXAM_MODULE_KEYWORDS):
        sub_module_db = EXAM_DB

    elif module == "Inventory" and sub in get_the_list_of_module(INVENTORY_MODULE_KEYWORDS):
        sub_module_db = INVENTORY_DB

    if sub_module_db is None:
        return jsonify([])

    return jsonify(get_the_list_of_module(sub_module_db))

# ---------------------------
# FINAL SEARCH (POST)
# ---------------------------
@app.route("/api/search", methods=["POST"])
def final_search():
    data = request.json
    print("🔥 Received from frontend:", data)
    module = data.get("module")
    sub_module = data.get("submodule")
    search_value = data.get("search_value")
    print("🔥 Searching for:", search_value)
    result = []

    if module == "Preadmission" and sub_module in get_the_list_of_module(PREADMISSION_MODULE_KEWORDS):
        result = to_get_the_value_from_df(search_value, list_of_pre_admision)

    elif module in ("Admission", "Entry") and sub_module in get_the_list_of_module(ADMISSION_MODULE_KEWORDS):
        result = to_get_the_value_from_df(search_value, list_of_admision)

    elif module in ("Fees", "Charges") and sub_module in get_the_list_of_module(FEES_MODULE_KEYWORDS):
        result = to_get_the_value_from_df(search_value, list_of_fees)

    elif module == "HRMS" and sub_module in get_the_list_of_module(HRMS_MODULE_KEYWORDS):
        result = to_get_the_value_from_df(search_value, list_of_HRMS)

    elif module == "Exam" and sub_module in get_the_list_of_module(EXAM_MODULE_KEYWORDS):
        result = to_get_the_value_from_df(search_value, list_of_Exam)

    elif module == "Inventory" and sub_module in get_the_list_of_module(INVENTORY_MODULE_KEYWORDS):
        result = to_get_the_value_from_df(search_value, list_of_Inventory)

    else:
        return jsonify({"error": "Invalid module or submodule"}), 400
    print(result)
    return jsonify([result])

if __name__ == "__main__":
    app.run(port=5000, debug=True)