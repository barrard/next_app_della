const Transaction_Popup = ({gas_estimate, gas_price, transaction_type, show_pw_input, on_gas_price_changed,
  on_gas_estimate_changed, handle_submit}) =>{

  return (
<>
    {/* <transition name="slide-fade"> */}
    {show_pw_input &&
      <div 
       
      class="card gas_price_password_popup_box shadow" 
      style={{width: '18rem'}}
    >
      <div class="card-body">
        <h5 class="card-title">{transaction_type}</h5>
        <p class="card-text">Transaction details.</p>
        <div class="form-group">
          <label for="total gas">Total Gas Estimate</label>
          <input 
            value={gas_estimate}
            onChange={()=> on_gas_estimate_changed(event.target.value)} 
            type="number" 
            class="form-control"  
            aria-describedby="total gas" 
            placeholder="Total Gas"
          />
          <small class="form-text text-muted">Left over gas is returned.</small>
        </div>
        <div class="form-group">
          <label for="Gas Price">Gas Price</label>
          <input 
            value={gas_price} 
            onChange={()=> on_gas_price_changed(event.target.value)} 
            type="number" class="form-control" aria-describedby="gas price" 
            placeholder="Gas Price"
          />
          <small class="form-text text-muted">Price per Gas Unit.</small>
        </div>
  
        <div class="alert alert-info" role="alert">
          Price check <span>{gas_estimate * gas_price}</span>
        </div>
        <div class="form-group">
          <label for="wallet password">Wallet Password</label>
          <input 
            type="password" 
            class="form-control" 
            aria-describedby="wallet password" 
            placeholder="Wallet Password"
          />
          <small class="form-text text-muted">Password set when when you created your wallet.</small>
        </div>
        <a href="#" 
          onClick={handle_submit} class="btn btn-primary">SUBMIT</a>
      </div>
    </div>}

    {/* </transition>  */}
  </>
  )
}

export default Transaction_Popup