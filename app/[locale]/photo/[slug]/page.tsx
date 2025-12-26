
import PhotoDetail from "@/components/Photo/PhotoDetail/PhotoDetail";

// Modify the generateMetadata function to fetch the data based on the slug


const PhotoDetailPage = ({ params }: { params: { slug: string } }) => {
  return (
    <div className="text-3xl font-mainB">
      <PhotoDetail params={params} /> {/* Pass the params to BlogDetail */}
      <div></div>
    </div>
  );
};

export default PhotoDetailPage;
