from prompt_toolkit import prompt
from prompt_toolkit.completion import WordCompleter
from src.search_text import from_key_board
from src.data_base_collection import *
from src.word_comp import word_completor
from src.kn_to_eng import live_kannada_to_english
sub_Module =""
def to_return_choice(your_input,module_text):
    if your_input == 1:
        completer = word_completor(module_text)
        sub_Module = prompt("Type word: ", completer=completer)
    elif your_input == 2:
        sub_Module = live_kannada_to_english()
        print(f"Converted (English): {sub_Module.title()}")
        sub_Module = sub_Module.title()
    return sub_Module  


def to_return_choice(your_input,module_text):
    if your_input == 1:
        completer = word_completor(module_text)
        sub_Module = prompt("Type word: ", completer=completer)
    elif your_input == 2:
        sub_Module = live_kannada_to_english()
        print(f"Converted (English): {sub_Module.title()}")
        sub_Module = sub_Module.title()
    return sub_Module 
  
def to_choose_module(module_name):
    if module_name == "Preadmission":
        from_key_board(PREADMISSION_MODULE_KEWORDS,module_name)
    elif module_name == "Admission" or module_name == "Entry":
        from_key_board(ADMISSION_MODULE_KEWORDS,module_name)
    elif module_name == "Fees" or module_name =="Charges":
        from_key_board(FEES_MODULE_KEYWORDS,module_name)
    elif module_name == "Exam":
        from_key_board(EXAM_MODULE_KEYWORDS,module_name)
    elif module_name == "HRMS":
        from_key_board(HRMS_MODULE_KEYWORDS,module_name)
    elif module_name == "Inventory":
        from_key_board(INVENTORY_MODULE_KEYWORDS,module_name)
    else:
        pass