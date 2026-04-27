from pydantic import BaseModel

class SearchInput(BaseModel):
    location: str
