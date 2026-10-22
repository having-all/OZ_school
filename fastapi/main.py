from fastapi import FastAPI, Path, Query

app = FastAPI()


ITEMS = [
    {"id": 1, "name":"apple", "price":100 },
    {"id": 2, "name":"banana", "price":200 },
    {"id": 3, "name":"cherry", "price":300 },
]

@app.get(
        "/items"
        summary = 전체 상품 조회 API )
def get_items_handler():
    return ITEMS

# 상품 검색 API
@app.get("/items/search")
def search_items_handler(
    q: str = Query(..., min_length=2)
    ): # query parameter
    searched = []
    for item in ITEMS:
        if q in item["name"]:
            searched.append(item)
    return searched

# 단일 상품 조회 API(상세보기)
# path parameter : {item_id}
# Path(...): 기본값을 써 주겠다
# 숫자범위: ge, le, gt, lt
# 최대 길이: max_length
# 최대 숫자수: max_digits

# Path가 들어 있는 것은 나중으로 보내줘야 함
@app.get("/items/{item_id}")
def get_item_detail_handler(
    item_id: int = Path(..., ge=1, le=3) #Path (...): 기본값을 쓰겠다, greater than equal =1, less than equal = 3 => 데이터 유효성 검사
    ):
    return ITEMS[item_id - 1]

# query, path 같이 사용 가능