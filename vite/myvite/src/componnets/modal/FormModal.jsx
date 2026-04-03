import "../modal/FormModal.css";

const FormModal = ({ onClose }) => {
  return (
    <div className="modal-wrapper">
      {/* Overlay-ə klikləyəndə modalın bağlanması praktikada çox yayğındır */}
      <div className="overlay" onClick={onClose}></div>

      <div className="modal-content">
        <form>
          <h2>Giriş</h2>
          <input type="text" placeholder="Email" />
          <input type="password" placeholder="Şifrə" />
          <button type="submit">Daxil ol</button>
        </form>
        <button onClick={onClose} className="close-btn">
          X
        </button>
      </div>
    </div>
  );
};
export default FormModal;
