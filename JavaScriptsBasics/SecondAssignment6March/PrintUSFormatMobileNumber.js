function formatMobileNumberToUS() {
  // Generate random digits for area code (3 digits)
  const areaCode = Math.floor(Math.random() * 900) + 100;
  
  // Generate random digits for exchange code (3 digits)
  const exchangeCode = Math.floor(Math.random() * 900) + 100;
  
  // Generate random digits for line number (4 digits)
  const lineNumber = Math.floor(Math.random() * 9000) + 1000;
  
  // Format as (XXX) XXX-XXXX
  const usFormatNumber = `(${areaCode}) ${exchangeCode}-${lineNumber}`;
  
  console.log("Mobile number in US Format: " + usFormatNumber);
  return usFormatNumber;
}

// Call the function
formatMobileNumberToUS();
