import Types "../types/content";
import ContentLib "../lib/content";

mixin () {
  public query func getBusinessInfo() : async Types.BusinessInfo {
    ContentLib.getBusinessInfo();
  };

  public query func getServices() : async [Types.Service] {
    ContentLib.getServices();
  };

  public query func getTeam() : async [Types.TeamMember] {
    ContentLib.getTeam();
  };

  public query func getTestimonials() : async [Types.Testimonial] {
    ContentLib.getTestimonials();
  };

  public query func getGallery() : async [Types.GalleryImage] {
    ContentLib.getGallery();
  };
};
