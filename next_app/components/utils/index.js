
//categories
export const categories = [
  'completed',
  'active',
  'cancled',
  'started',
  'seeking support'
]


//home styles
export const home_styles = [
  'New Construction',
  'Older Home',
  "Duplex",
  // 'City',
  // 'State',//search filters
  // 'Zip',
  'Single Family',
  'Condominium',
  'Townhome',
  'Multi Family',
  'Other'
]
//Shared equity agreement types
export const agreement_types = [
  'long term',
  'short term',
  'force by-back',
  'no buy-back'

]


export function retry(time, fn){

  var try_again = setTimeout(async () => {

    try {
      const ran = await fn()
      if (ran) clearInterval(try_again)
    } catch (err) {
      console.log(err)
      console.log('Try again?')
    }
    
  }, time);

}