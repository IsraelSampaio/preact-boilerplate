import { Box, CssBaseline } from "@mui/material";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
}

/**
 * Component MainLayout
 */
export const MainLayout = ({ children, title }: MainLayoutProps) => {
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <Header title={title} />
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - 240px)` },
          mt: 8, // para compensar o AppBar fixo
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
