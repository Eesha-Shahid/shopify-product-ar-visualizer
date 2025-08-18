import "./style.css";

const CustomSpinner = (props: { loading: boolean }) => {
  return (
    <>
      {props.loading && 
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "white",
            zIndex: 30,
          }}
        >
          <div className="spinner" />
        </div>
      }
    </>
  )
}

export default CustomSpinner;