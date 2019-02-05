// import { TransitionGroup, CSSTransition } from "react-transition-group";

function Error_Msg({ errors }) {
  let error_msg = errors.map((error, key) => (

        <div key={key} className={`alert alert-danger`}>
          {error.msg}
        </div>
  ))
     

    return (
        error_msg
    )
  }

export default Error_Msg