import { Button } from "antd";
import { useContactEdit } from "@widgets/contact-edit";
import { ContactForm, type IContactForm } from "@features/contact-form";
import { SModal, STitleModal, SWrapperEditForm } from "./contactEdit.styles";
import { useContactListStore } from "@entities/contact";

export const ContactEdit = () => {
  const { edit } = useContactListStore();
  const { open, setOpen, data, setData } = useContactEdit();

  const handleClose = () => {
    setOpen(false);
    setData(null);
  };

  const handleSubmit = (values: IContactForm) => {
    if (data?.id) {
      edit({
        id: data.id,
        name: values.name,
        position: values.position,
        phone: values.phone,
      });
    }

    handleClose();
  };

  return (
    <SModal
      title={<STitleModal>Редактирование контакта</STitleModal>}
      width={800}
      centered={true}
      open={open}
      destroyOnHidden={true}
      footer={null}
      onCancel={handleClose}
      closeIcon={<Button onClick={handleClose}>Закрыть</Button>}
    >
      <SWrapperEditForm>
        <ContactForm
          onSubmit={handleSubmit}
          submitText="Изменить"
          name={data?.name}
          phone={data?.phone}
          position={data?.position}
        />
      </SWrapperEditForm>
    </SModal>
  );
};
