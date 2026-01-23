export default function BookingDetailsScreen({ route }) {
  const { workId } = route.params;

  const [technician, setTechnician] = useState(null);
  const [client, setClient] = useState(null);
  const [polyline, setPolyline] = useState("");

  const [eta, setEta] = useState("--");
  const [distance, setDistance] = useState("--");

  const fetchTrack = async () => {
    const res = await fetch(`${BASE_URL}/api/track-technician/${workId}`);
    const data = await res.json();

    setTechnician(data?.technician?.coordinates);
    setClient(data?.client?.coordinates);

    setEta(data?.eta);
    setDistance(data?.distance);

    setPolyline(data?.polyline || "");
  };

  useEffect(() => {
    fetchTrack();

    const socket = io(BASE_URL, { transports: ["websocket"] });

    socket.on("connect", () => {
      socket.emit("join-work", { workId });
    });

    socket.on("work-track", (payload) => {
      setTechnician({ lat: payload.lat, lng: payload.lng });
    });

    return () => socket.disconnect();
  }, [workId]);

  return (
    <>
      {/* Native Kotlin Google Map */}
      <NativeTrackingMap
        technician={technician}
        client={client}
        polyline={polyline}
        height={320}
      />

      {/* ETA / Distance */}
      {/* yaha tu apna bottomsheet UI me show kar de */}
    </>
  );
}