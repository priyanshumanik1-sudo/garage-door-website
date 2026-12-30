import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { doorStyles, navLinks, resources } from "@/data/site";
import { scrollToSectionAfterClose } from "@/lib/scroll";
import { useGallery } from "./GalleryContext";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { setFilter, setSelected } = useGallery();

  const goTo = (id: string) => {
    onOpenChange(false);
    scrollToSectionAfterClose(id);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Search</DialogTitle>
      <DialogDescription className="sr-only">
        Search door styles, sections and guides
      </DialogDescription>
      <CommandInput placeholder="Search door styles and guides" />
      <CommandList>
        <CommandEmpty>No matches. Try “carriage”, “glass” or “insulation”.</CommandEmpty>
        <CommandGroup heading="Door styles">
          {doorStyles.map((door) => (
            <CommandItem
              key={door.id}
              value={door.name}
              keywords={[door.category, door.description]}
              onSelect={() => {
                onOpenChange(false);
                setFilter("All");
                setSelected(door);
              }}
            >
              <img src={door.src} alt="" className="h-10 w-14 object-cover" loading="lazy" />
              <span>{door.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Guides">
          {resources.map((item) => (
            <CommandItem key={item.id} value={item.question} onSelect={() => goTo("resources")}>
              {item.question}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Sections">
          {navLinks.map((link) => (
            <CommandItem
              key={link.id}
              value={`${link.label} section`}
              onSelect={() => goTo(link.id)}
            >
              {link.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
