export const stockReducer = (state, action) => {
    switch (action.type) {
        case "ADD_STOCK":
            return {
                ...state,
                stock: action.payload
            };
        
        default:
            return state;
    }
};