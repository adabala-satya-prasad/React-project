 export function counterReducer(state,action)
{

    if(action.type=='i')
    {
        return state+1
    }
    else if(action.type=='d')
    {
        return state-1
    }
    else if(action.type=='a')
    {
        return state+action.data
    }
    else if(action.type=='r')
    {
        return 0
    }
}
export function CartReducer(state,action)
{
    if(action.type=='addCart')
        return [...state,{id:action.id,qty:1}]
    else if(action.type=='inc')
        return state.map(cartItem=>{
            if(cartItem.id==action.id)
                return {...cartItem,qty:cartItem.qty+action.data}
            else
                return cartItem
            } )
    else if(action.type=='dec')
        return state.map(cartItem=>{
            if(cartItem.id==action.id)
                return {...cartItem,qty:cartItem.qty-1}
            else
                return cartItem
            } )  
    else if(action.type=='reset')
        return state.filter(cartItem=>cartItem.id!=action.id)              
    else
        return state
}