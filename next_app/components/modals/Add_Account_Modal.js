const Add_Account_Modal = ({ add_account, handle_input, add_private_key }) => (
  <div
    className="modal fade"
    id="add_account_key_modal"
    tabindex="-1"
    role="dialog"
  >
    <div className="modal-dialog" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Add Account</h5>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Account Private Key</label>
            <input
              onChange={() =>
                handle_input({ add_private_key: event.target.value })
              }
              value={add_private_key}
              type="text"
              className="form-control"
              placeholder="Account Private Key"
            />
            <small className="form-text text-muted">
              Please keep your private key in a safe place
            </small>
          </div>
        </div>
        <div className="modal-footer">
          <button
            onClick={add_account}
            data-dismiss="modal"
            className="btn btn-primary"
          >
            ADD
          </button>
          <button
            onClick={() => {}}
            className="btn btn-warning"
            data-dismiss="modal"
          >
            CANCLE
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Add_Account_Modal;
