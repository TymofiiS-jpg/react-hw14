import { SET_USER_INFO } from "./actions";

const initialState = {
    name: "Guest",
    status: "Inactive"
};

export const userReducer = (state = initialState, action) => {
    switch(action.payload){
        case SET_USER_INFO:
            return{
                ...state,
                name: action.payload.name,
                status: action.payload.status
            };
            default:
                return state
    }
}