import { Trash2 } from "lucide-react";
import { deleteItem, updateItem } from "../../services/cmsService";

const EnquiriesManager = ({ enquiries = [], onRefresh, onSuccess, onError }) => {
  const handleStatusChange = async (id, status) => {
    try {
      await updateItem("/enquiries", id, { status });
      onSuccess("Enquiry status updated.");
      await onRefresh();
    } catch (err) {
      onError("Failed to update enquiry status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return;
    try {
      await deleteItem("/enquiries", id);
      onSuccess("Enquiry deleted.");
      await onRefresh();
    } catch (err) {
      onError("Failed to delete enquiry.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xl font-bold text-white">Contact Enquiries</h2>
        <p className="text-xs text-white/60">
          View and manage messages submitted through the Talk to an Expert page
        </p>
      </div>

      {enquiries.length === 0 ? (
        <div className="bg-[#121218] border border-white/10 p-8 text-center text-sm text-white/60 rounded">
          No enquiries received yet.
        </div>
      ) : (
        <div className="space-y-3">
          {enquiries.map((item) => (
            <div
              key={item._id}
              className="bg-[#121218] border border-white/10 p-4 rounded flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    {item.name}
                  </span>
                  <span className="text-xs text-[#00FEA8]">{item.email}</span>
                  {item.phone && (
                    <span className="text-xs text-white/50">{item.phone}</span>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#BE7BFF]">
                  {item.subject}
                </p>
                <p className="text-xs text-white/75">{item.message}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={item.status || "New"}
                  onChange={(e) => handleStatusChange(item._id, e.target.value)}
                  className="bg-[#080808] border border-white/15 px-2.5 py-1.5 text-xs text-white rounded"
                >
                  <option value="New">New</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnquiriesManager;
