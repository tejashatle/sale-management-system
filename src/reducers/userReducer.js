export const userReducer = (state, action) => {
    switch (action.type) {
        case "VALIDATE_USER":
            return {
                ...state,
                user: action.payload
            };
        case "ADD_USER":
            return {
                ...state,
                user: action.payload
            };
        case "LOGOUT":
            return {
                ...state,
                user: null
            };
        default:
            return state;
    }
};