import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QrScanner() {
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [responseData, setResponseData] = useState(null);
  const [cameras, setCameras] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scanCooldown, setScanCooldown] = useState(false);
  const scannerRef = useRef(null);

  useEffect(() => {
    scannerRef.current = new Html5Qrcode("qr-reader");

    const fetchCameras = async () => {
      try {
        const devices = await Html5Qrcode.getCameras();
        if (devices && devices.length) {
          setCameras(devices);
          setSelectedCamera(devices[0].id);
        }
      } catch (err) {
        console.error("Error getting cameras", err);
        setErrorMessage("Could not access cameras: " + err.message);
      }
    };

    fetchCameras();

    return () => {
      stopScanner();
    };
  }, []);

  useEffect(() => {
    if (selectedCamera && !scanResult && !scanCooldown) {
      const timerId = setTimeout(() => {
        startScanner();
      }, 300);

      return () => clearTimeout(timerId);
    }
  }, [selectedCamera, scanResult, scanCooldown]);

  const startScanner = async () => {
    if (!scannerRef.current || isScanning || !selectedCamera) return;

    if (scannerRef.current.isScanning) {
      await stopScanner();
    }

    try {
      setIsScanning(true);
      setErrorMessage("");
      setSuccessMessage("");

      const qrboxSize = 250;

      const config = {
        fps: 10,
        qrbox: { width: qrboxSize, height: qrboxSize },
        aspectRatio: 1.0,
        formatsToSupport: [Html5Qrcode.FORMAT_QR_CODE]
      };

      await scannerRef.current.start(
        { deviceId: selectedCamera },
        config,
        onScanSuccess,
        () => {}
      );
    } catch (err) {
      console.error("Failed to start scanner:", err);
      setErrorMessage(`Camera error: ${err.message || err}`);
      setIsScanning(false);
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      try {
        await scannerRef.current.stop();
      } catch (err) {
        console.error("Error stopping scanner:", err);
      }
      setIsScanning(false);
    }
  };

  const onScanSuccess = (decodedText) => {
    console.log("QR Code detected:", decodedText);
    setScanResult(decodedText);
    stopScanner();
    handleAddToDatabase(decodedText);

    // Implement scan cooldown to prevent rapid successive scans
    setScanCooldown(true);
    setTimeout(() => {
      setScanCooldown(false);
    }, 3000); // 3 second cooldown
  };

  const handleReset = () => {
    setScanResult(null);
    setErrorMessage("");
    setSuccessMessage("");
    setResponseData(null);
  };

  const handleCameraChange = (e) => {
    const newCameraId = e.target.value;
    setSelectedCamera(newCameraId);
  };

  const handleAddToDatabase = async (qrData) => {
    if (!qrData) return;

    try {
        setIsSubmitting(true);
        setErrorMessage("");

        const dataToSend = {
            qrData: qrData
        };

        console.log("Sending QR data to server:", dataToSend);

        const response = await fetch('http://localhost/apiiii/attendanceStudent.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataToSend),
            credentials: 'include'
        });

        // Log the raw response for debugging
        const responseText = await response.text();
        console.log("Raw server response:", responseText);

        let data;
        try {
            // Try to parse the response as JSON
            data = JSON.parse(responseText);
        } catch (jsonError) {
            console.error("Failed to parse server response as JSON:", jsonError);
            throw new Error("Server returned invalid JSON. Response: " + responseText.substring(0, 100));
        }

        if (data.success) {
          setResponseData(data);
          setSuccessMessage(data.message || 'Attendance recorded successfully');
      } else {
          setResponseData(null);
          // Handle specific error cases
          if (data.message === 'Student not found') {
              setErrorMessage('Student not found in our records');
          } else if (data.message === 'No session scheduled for today') {
              setErrorMessage('No NSTP session scheduled for today');
          } else {
              setErrorMessage(data.message || data.error || 'Failed to process QR code');
          }
      }

    } catch (err) {
        console.error("Error processing QR code:", err);
        setErrorMessage(`Error: ${err.message || 'Failed to communicate with server'}`);
    } finally {
        setIsSubmitting(false);
    }
  };

  const getActionMessage = () => {
    if (!responseData) return null;

    const actionMessages = {
      check_in: (
        <div className="mt-2">
          <p className="font-medium">Student checked in:</p>
          <p><span className="font-medium">Name:</span> {responseData.student?.name}</p>
          <p><span className="font-medium">Time:</span> {responseData.timeIn}</p>
          <p><span className="font-medium">Status:</span> {responseData.status === 'late' ?
            <span className="text-orange-600 font-medium">Late</span> :
            <span className="text-green-600 font-medium">Present</span>}
          </p>
        </div>
      ),
      check_out: (
        <div className="mt-2">
          <p className="font-medium">Student checked out:</p>
          <p><span className="font-medium">Name:</span> {responseData.student?.name}</p>
          <p><span className="font-medium">Time:</span> {responseData.timeOut}</p>
          <p><span className="font-medium">Status:</span> {responseData.status === 'late' ?
            <span className="text-orange-600 font-medium">Late</span> :
            <span className="text-green-600 font-medium">Present</span>}
          </p>
        </div>
      ),
      already_complete: (
        <div className="mt-2">
          <p className="font-medium text-red-500">Attendance already completed:</p>
          <p><span className="font-medium">Name:</span> {responseData.student?.name}</p>
          <p><span className="font-medium">Time In:</span> {responseData.timeIn}</p>
          <p><span className="font-medium">Time Out:</span> {responseData.timeOut}</p>
          <p><span className="font-medium">Status:</span> {responseData.status === 'late' ?
            <span className="text-orange-600 font-medium">Late</span> :
            <span className="text-green-600 font-medium">Present</span>}
          </p>
        </div>
      )
    };

    return actionMessages[responseData.action] || null;
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-xl font-semibold mb-4">QR Code Scanner</h2>

      {cameras.length > 1 && (
        <div className="mb-4 w-full max-w-xl">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Camera
          </label>
          <select
            value={selectedCamera || ""}
            onChange={handleCameraChange}
            className="w-full p-2 border rounded-md"
          >
            {cameras.map(camera => (
              <option key={camera.id} value={camera.id}>
                {camera.label || `Camera ${camera.id}`}
              </option>
            ))}
          </select>
        </div>
      )}

      {!scanResult ? (
        <>
          <div
            id="qr-reader"
            className="w-full max-w-xl border rounded-md shadow-md overflow-hidden"
            style={{ height: "450px" }}
          ></div>

          {errorMessage && (
            <div className="mt-2 p-2 bg-red-100 border border-red-500 rounded-md w-full max-w-xl">
              <p className="text-red-700">{errorMessage}</p>
            </div>
          )}

          <p className="mt-2 text-gray-600 text-sm">
            {isScanning
              ? "Position QR code within the frame"
              : "Starting camera..."}
          </p>
        </>
      ) : (
        <div className="mt-4 p-4 bg-green-100 border border-green-500 rounded-md w-full max-w-xl">
          <p className="text-green-700 font-medium">Scanned QR Code:</p>
          <p className="break-words mt-2 bg-white p-2 rounded">{scanResult}</p>

          {successMessage && (
            <div className="mt-2 p-2 bg-blue-100 border border-blue-500 rounded-md">
              <p className="text-green-500">{successMessage}</p>
            </div>
          )}

          {errorMessage && (
            <div className="mt-2 p-2 bg-red-100 border border-red-500 rounded-md">
              <p className="text-red-700">{errorMessage}</p>
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Scan Again
            </button>
          </div>

          {scanResult && (scanResult.startsWith("http") || scanResult.startsWith("https")) && (
            <a
              href={scanResult}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-blue-600 underline"
            >
              Open Link
            </a>
          )}
        </div>
      )}

      {isSubmitting && (
        <div className="mt-4 p-4 bg-yellow-100 border border-yellow-500 rounded-md w-full max-w-xl">
          <p className="text-yellow-700 font-medium">Submitting data...</p>
        </div>
      )}

      {getActionMessage()}
    </div>
  );
}
