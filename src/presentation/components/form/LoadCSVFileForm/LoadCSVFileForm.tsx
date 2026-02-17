//import styles from './load-csvfile-form.module.css';

import { EXPECTED_COLUMN_CSV, type CsvFile } from "@domain/models";
import { validateCsvFile } from "@domain/services";
import { usePopulateCSVData } from "@hooks/usePopulateCSVData";
import proxy, { ContentType } from "@infrastructure/api";
import { ActionIcon, Autocomplete, Button, Flex, Group, Loader, Modal, Paper, Stack, Text, Title } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { notifications } from "@mantine/notifications";
import { IconFileTypeCsv, IconTrash, IconUpload, IconX } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useState } from "react";


export interface LoadCSVFileFormProps {
  openedModalFile: boolean,
  closeModalFile: (files?: CsvFile[], setFiles?: React.Dispatch<React.SetStateAction<CsvFile[]>>) => void
}

export const LoadCSVFileForm = ({ openedModalFile, closeModalFile }: LoadCSVFileFormProps) => {
  const populateData = usePopulateCSVData();

  const [files, setFiles] = useState<CsvFile[]>([]);
  const [operator, setOperator] = useState<string | undefined>("");
  const handleFileChange = useCallback(async (_files: File[]) => {
    const validatedFiles = await Promise.all(
      _files.map(async (file) => {
        const result = await validateCsvFile(file, EXPECTED_COLUMN_CSV);
        return {
          file,
          isValid: result.valid,
          error: result.error,
          isLoading: false,
          isUploaded: false
        };
      })
    );
    setFiles((prev) => [...prev, ...validatedFiles]);
  }, [files])

  const handleUploadMutation = useMutation({
    mutationFn: async (file: CsvFile) => {
      if (!operator) {
        throw new Error("Veuillez choisir un opérateur")
      }
      const response = await proxy.api.gsmScanCreate({ file: file.file, operator: operator }, { type: ContentType.FormData })
      return response
    },
    onSuccess: async (response) => {
      notifications.show({
        title: "Fichier chargé",
        message: `Le fichier ${response.data.file} a bien été chargé, ${response.data.csv_lines.length} lignes ont été ajoutées`,
        color: "green",
        icon: <IconFileTypeCsv size={16} />,
        loading: false
      })
    },
    onError: (error) => {
      notifications.show({
        title: "Erreur",
        message: error.message,
        color: "red",
        icon: <IconX size={16} />,
        loading: false,
        autoClose: false,
      })
      throw error
    }
  })

  const handleUpload = async () => {
    for (const file of files) {
      if (file.isValid) {
        file.isLoading = true
        try {
          await handleUploadMutation.mutateAsync(file)
        } catch (error: Error | any) {
          file.error = error.message
        }
        file.isLoading = false
        file.isUploaded = true
      }
    }
    files.filter(file => !file.isUploaded).length === 0 && closeModalFile(files, setFiles)
    setFiles((prev) => prev.filter(file => !file.isUploaded))
    await populateData.refetch()
  }

  return (
    <>
      <Modal
        size="lg"
        centered
        opened={openedModalFile}
        onClose={closeModalFile}
        title="Ajouter un ficher à la map">

        {files.length === 0
          ? (
            <Stack>
              <Autocomplete data={[]} value={operator} onChange={setOperator} placeholder="Opérateur" />
              <Dropzone
                onDrop={(files) => handleFileChange(files)}
                onReject={(files) => { console.log(files) }}
                maxSize={5 * 1024 ** 2}
                accept={['text/csv']}
              >
                <Group justify="center" gap="xl" mih={220} style={{ pointerEvents: 'none' }}>
                  <Dropzone.Accept>
                    <IconUpload size={52} color="var(--mantine-color-blue-6)" stroke={1.5} />
                  </Dropzone.Accept>
                  <Dropzone.Reject>
                    <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
                  </Dropzone.Reject>
                  <Dropzone.Idle>
                    <IconFileTypeCsv size={52} color="var(--mantine-color-dimmed)" stroke={1.5} />
                  </Dropzone.Idle>

                  <div>
                    <Text size="xl" inline ta='center'>
                      Faites glisser les fichier csv ici ou cliquez pour sélectionner des fichiers
                    </Text>
                    <Text size="sm" c="dimmed" inline mt={7} ta="center">
                      Joignez autant de fichiers que vous le souhaitez, chaque fichier ne doit pas dépasser 5 Mo
                    </Text>
                  </div>
                </Group>
              </Dropzone>
            </Stack>
          )
          : (
            <Stack style={{ minHeight: '50vh' }}>
              <Title order={4} c="primary">Fichiers chargés pour l'operateur {operator}</Title>
              <Stack flex={1}>
                {files.map((item, index) => (
                  <Paper
                    key={index}
                    withBorder
                    p="sm"
                    radius="md"
                    style={{
                      borderColor: item.isValid ? 'green' : 'red',
                    }}
                  >
                    <Group justify="space-between" wrap="nowrap" align="start">
                      <Group wrap="nowrap" align="start">
                        <IconFileTypeCsv color={item.isValid ? 'green' : 'red'} />
                        <div>
                          <Text size="sm">{item.file.name}</Text>
                          <Text size="xs" c={item.isValid ? 'green' : 'red'}>
                            {item.isValid ? 'Valide' : item.error}
                          </Text>
                        </div>
                      </Group>

                      {
                        item.isUploaded
                          ? (
                            <></>
                          )
                          : item.isLoading

                            ? (
                              <Loader />
                            ) :
                            (
                              <ActionIcon
                                color="red"
                                variant="light"
                                onClick={() =>
                                  setFiles(files.filter((_, i) => i !== index))
                                }
                              >
                                <IconTrash size={16} />
                              </ActionIcon>
                            )
                      }
                    </Group>
                  </Paper>
                ))}

              </Stack>
              <Flex justify="flex-end" mt="md">
                <Button
                  onClick={handleUpload}
                  loading={handleUploadMutation.isPending}
                  disabled={files.some((f) => !f.isValid)}>
                  Envoyer
                </Button>
              </Flex>
            </Stack>
          )
        }
      </Modal>
    </>
  );
};
