function validOtp(otp) {
    // Your code here
    if (typeof otp === "string" && otp.length === 8 && otp.startsWith("ph-")){
        return true;
    }
    else if(typeof otp === 'string' && otp.length < 8 && otp.startsWith("ph-")){
        return false;
    }

    else if(typeof otp === 'string' && otp.length >= 8 ){
        return false;
    }
    else if (typeof otp !== "string"){
        return "Invalid"
    }
}


console.log(validOtp("phi-2026"))