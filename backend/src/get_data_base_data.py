import pandas as pd
def get_the_list_of_module(MODULE_NAME):
    list_of_data =[]
    with open(MODULE_NAME,"r",encoding="utf-8") as file:
        content_of_file =file.readlines()
        for line_by_line in content_of_file:
            list_of_data.append(line_by_line.replace("\n",""))
    return list_of_data

