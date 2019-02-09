export const Property_Edit_Box = ({
                                crowdsale,
                                current_eth_price,
                                DOLLARS_PER_TOKEN
                              }) =>{
                                function photo_count() {
                                  return crowdsale.photos.length
                                }
                               
                                function calculated_amount_tokens() {
                                  return (Math.ceil(crowdsale.dollar_goal / DOLLARS_PER_TOKEN))//TODO hard foded price in USD per token
                                }
                                function calculated_eth_per_token() {
                                  return Math.round((DOLLARS_PER_TOKEN / current_eth_price) * 100000) / 100000
                                }
                                function calculated_total_eth() {
                                  return Math.round((calculated_amount_tokens * calculated_eth_per_token) * 100000) / 100000
                                }
                                function calculated_percent_funded() {
                                  return ((crowdsale.downpayment / crowdsale.dollar_goal) * 100).toFixed(2)
                                }
                      return(
  <div class="card">



    {photo_count || crowdsale.main_crowdsale_img &&
    <div class="text-center">
      <img src={`/static/crowdsale_photos/${crowdsale.main_crowdsale_img}`} class="img-fluid" />
    </div>}
    {!photo_count && !crowdsale.main_crowdsale_img &&
    <div class="text-center">
      <span class="">
        <strong>Upload some images</strong>
      </span>
    
      <img src="/static/img/house-placeholder.jpg" class="img-fluid" />
    </div>}


  <div class="card-block" class="pb-1" style={{position: 'relative',
                                                paddingBottom: '60px', 
                                                minHeight: '250px'}}>

    <div class="row">
      <div class="col-12 flex-inline reverse">
        <h6 class="inline">
          <a href={`/crowdsale/${crowdsale.id}`}>
            Tax ID: {crowdsale.tax_id}</a>
        </h6>

      </div>
    </div>

    <p class="desc keep-whitespace"><strong>Description:  </strong>{ crowdsale.description }</p>
    <p class="desc"><strong>Home Style:  </strong>{ crowdsale.home_style }</p>
    <p class="desc"><strong>Contract Type:  </strong>{ crowdsale.shared_equity_agreement_type }</p>



  <div class="card-footer text-muted wrap">

          <div class="col text-center my-2">
            <p class="underline-blue mb-1">Downpayment</p>
            <h6 class="mt-0 mb-0">
              <strong>${crowdsale.downpayment}</strong>
            </h6>
          </div>
          <div class="col text-center my-2">
            <p class="underline-blue mb-1">Goal</p>
            <h6 class="mt-0 mb-0">
              <strong>${crowdsale.dollar_goal}</strong>
            </h6>
          </div>

          <div class="col text-center my-2">
            <p class="underline-blue mb-1">Tokens</p>
            <h6 class="mt-0 mb-0">
              <strong>{ parseInt(calculated_amount_tokens()).toLocaleString('en-US')}</strong>
            </h6>
          </div>
          <div class="col text-center my-2">
            <p class="underline-blue mb-1">ETH/token</p>
            <h6 class="mt-0 mb-0">
              <strong>{calculated_eth_per_token()}</strong>
            </h6>
          </div>
          <div class="col text-center my-2">
            <p class="underline-blue mb-1">USD/ETH</p>
            <h6 class="mt-0 mb-0">
              <strong>${ current_eth_price }</strong>
            </h6>
          </div>

          </div>
          <div class="col text-center my-2">
            <p class="underline-blue mb-1">Total ETH</p>
            <h6 class="mt-0 mb-0">
              <strong>ETH { calculated_total_eth() }</strong>
               
            </h6>
          </div>
          <div style={{
            position: 'absolute', bottom: '10px',
            width: '86%'}}>
          <div class="funding-progress">
              <div 
                class="funding-progress-bar" 
                role="progressbar" 
                style={{width:`${calculated_percent_funded()}%`}}
                aria-valuenow={calculated_percent_funded()}
                 aria-valuemin="0" aria-valuemax="100">
                </div>
          </div>
          <p class="mb-1">{calculated_percent_funded()}% funded</p>
          </div>
        </div>
      </div>


)}