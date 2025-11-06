import { AutoTextSize } from "auto-text-size";

const NumericFormat = ({ value, maxLimit, className, autoTextSize }) => {
  let formatedText = Number(value);
  if (maxLimit && value.toString().length > maxLimit) {
    //if max linit enabled convert the number to scientific notation if larget thean maxlimit
    formatedText = Number.parseFloat(formatedText).toExponential(2);
  }

  //add thousand separator
  formatedText = formatedText.toLocaleString();
  console.log(formatedText);

  // for result let add auto text resuze to make text smaller if there is no space left and vise versa
  return (
    <span className={`select-none ${className}`}>
      {autoTextSize ? (
        <AutoTextSize
          mode={autoTextSize.mode}
          minFontSizePx={autoTextSize.minFontSize}
          maxFontSizePx={autoTextSize.maxFontSize}
          as={"p"}
          className="ml-auto"
        >
          {formatedText}
        </AutoTextSize>
      ) : (
        formatedText // ✅ শুধু value দাও, object নয়
      )}
    </span>
  );
};

export default NumericFormat;
