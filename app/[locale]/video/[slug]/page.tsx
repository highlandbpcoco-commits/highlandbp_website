
import VideoDetail from "@/components/Video/VideoDetail/VideoDetail";

// Modify the generateMetadata function to fetch the data based on the slug


const VideoDetailPage = ({ params }: { params: { slug: string } }) => {
  return (
    <div className="text-3xl font-mainB">
      <VideoDetail params={params} /> {/* Pass the params to BlogDetail */}
    </div>
  );
};

export default VideoDetailPage;
