import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  InputAdornment,
  OutlinedInput,
  FormControl,
  InputLabel,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import { useAppDispatch } from "../../../app/store/hooks";
import { toast, ToastContainer } from "react-toastify";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { actions } from "../../../app/store/rootReducer";
import { useNavigate } from "react-router-dom";

import { LoadingContainer } from "../../../components/boardPanel/styled";

interface Props {
  open: boolean;
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<Props> = ({ open, onClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const passwordSchema = z
    .object({
      oldPassword: z.string().min(1, "Informe sua senha atual"),
      password: z
        .string()
        .min(8, "A senha deve ter pelo menos 8 caracteres.")
        .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
        .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
        .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
        .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula."),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "As senhas não coincidem.",
      path: ["confirmPassword"],
    });

  type PasswordFormData = z.infer<typeof passwordSchema>;

  const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    p: 4,
    borderRadius: 2,
  };

  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (open) {
      reset();
    }
  }, [open]);

  const logout = () => {
    dispatch(actions.auth.logout());
    navigate("/login");
  };

  const onSubmit = async (data: PasswordFormData) => {
    setLoading(true);
    try {
      await dispatch(
        actions.changePassword.changePassword({
          data: {
            OldPassword: data.oldPassword,
            NewPassword: data.password,
          },
        })
      ).unwrap();
      toast.success("Senha alterada com sucesso!");
      reset({ confirmPassword: "", oldPassword: "", password: "" });
      setTimeout(() => {
        logout();
      }, 3000);
    } catch (err: any) {
      toast.error("Erro ao alterar senha.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" gutterBottom>
          Alterar Senha
        </Typography>

        <FormControl fullWidth margin="normal" variant="outlined">
          <InputLabel htmlFor="old-password">Senha atual</InputLabel>
          <OutlinedInput
            id="old-password"
            type={showOldPassword ? "text" : "password"}
            label="Senha atual"
            {...register("oldPassword")}
            error={!!errors.oldPassword}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowOldPassword((prev) => !prev)}
                  edge="end"
                >
                  {showOldPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
          {errors.oldPassword && (
            <Typography color="error" variant="caption">
              {errors.oldPassword.message}
            </Typography>
          )}
        </FormControl>

        <FormControl fullWidth margin="normal" variant="outlined">
          <InputLabel htmlFor="new-password">Nova senha</InputLabel>
          <OutlinedInput
            id="new-password"
            type={showNewPassword ? "text" : "password"}
            label="Nova senha"
            {...register("password")}
            error={!!errors.password}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  edge="end"
                >
                  {showNewPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
          {errors.password && (
            <Typography color="error" variant="caption">
              {errors.password.message}
            </Typography>
          )}
        </FormControl>

        <FormControl fullWidth margin="normal" variant="outlined">
          <InputLabel htmlFor="confirm-password">
            Confirmar nova senha
          </InputLabel>
          <OutlinedInput
            id="confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            label="Confirmar nova senha"
            {...register("confirmPassword")}
            error={!!errors.confirmPassword}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  edge="end"
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
          {errors.confirmPassword && (
            <Typography color="error" variant="caption">
              {errors.confirmPassword.message}
            </Typography>
          )}
        </FormControl>

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit(onSubmit)}
          sx={{ mt: 2 }}
        >
          {loading && (
            <LoadingContainer>
              <CircularProgress
                sx={{ color: theme.palette.primary.contrastText }}
                size={20}
              />
            </LoadingContainer>
          )}

          {!loading && "Alterar"}
        </Button>
        <ToastContainer position="top-right" autoClose={3000} />
      </Box>
    </Modal>
  );
};
